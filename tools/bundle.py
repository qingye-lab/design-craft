"""Check, build or verify the installable Design Craft skill. Requires Python 3.10+."""

import argparse
import hashlib
import posixpath
import re
import stat
import zlib
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import unquote, urlsplit
from zipfile import ZIP_DEFLATED, BadZipFile, ZipFile, ZipInfo

import yaml
from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parents[1]
NAME = "design-craft"
MARKDOWN = MarkdownIt("commonmark").enable("table")
STUDY = re.compile(r"assets/study-[a-z0-9-]+\.jpg")


def metadata(skill: str, agent: str) -> tuple[str, str, set[str]]:
    parts = re.fullmatch(r"---\r?\n(.*?)^---\r?\n(.*)", skill, re.MULTILINE | re.DOTALL)
    if not parts or not parts[2].strip():
        raise ValueError("SKILL.md needs YAML frontmatter and a nonempty body")
    header = yaml.safe_load(parts[1])
    config = yaml.safe_load(agent)
    try:
        name = header["name"]
        description = header["description"]
        version = header["metadata"]["version"]
        interface = config["interface"]
        display = interface["display_name"]
        short = interface["short_description"]
        prompt = interface["default_prompt"]
        implicit = config["policy"]["allow_implicit_invocation"]
    except (KeyError, TypeError) as exc:
        raise ValueError(f"Invalid SKILL.md or agents/openai.yaml metadata ({exc})") from exc
    if (
        name != NAME
        or not isinstance(version, str)
        or not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version)
    ):
        raise ValueError(f"Expected {NAME} with a numeric X.Y.Z version in SKILL.md")
    if not all(isinstance(v, str) and v.strip() for v in (description, display, short, prompt)):
        raise ValueError("Skill description and agent interface fields must be nonempty strings")
    if len(description) > 1024 or re.search(r"[<>]", description):
        raise ValueError("Invalid SKILL.md description")
    if not 25 <= len(short) <= 64 or header["metadata"].get("short-description", short) != short:
        raise ValueError("Keep the short descriptions consistent and 25–64 characters long")
    if implicit is not True or not re.search(rf"\${NAME}(?![a-zA-Z0-9_-])", prompt):
        raise ValueError("Check implicit invocation and $design-craft in agents/openai.yaml")
    icons = set()
    for key in ("icon_small", "icon_large"):
        if key in interface:
            icon = interface[key]
            if not isinstance(icon, str) or not re.fullmatch(
                r"\./assets/[A-Za-z0-9_-]+\.svg", icon
            ):
                raise ValueError(f"Expected a local SVG in assets/ for {key}")
            icons.add(icon.removeprefix("./"))
    return version, parts[2], icons


def local_links(name: str, markdown: str) -> set[str]:
    links = set()
    for token in MARKDOWN.parse(markdown):
        for child in token.children or ():
            if child.type not in ("link_open", "image"):
                continue
            url = urlsplit(child.attrGet("href" if child.type == "link_open" else "src"))
            if url.scheme in ("https", "http", "mailto"):
                continue
            if url.netloc or url.scheme:
                raise ValueError(f"{name} contains an unsupported link: {url.geturl()}")
            if url.path:
                path = posixpath.join(posixpath.dirname(name), unquote(url.path))
                links.add(posixpath.normpath(path))
    return links


def collect(root: Path) -> tuple[str, dict[str, bytes]]:
    """Ship the entry point, its notes and their linked studies, agent metadata and icons."""

    def read(name: str) -> bytes:
        path = root / name
        if path.parent.is_symlink() or path.is_symlink() or not path.is_file():
            raise ValueError(f"Expected a regular file without symlinks: {name}")
        data = path.read_bytes()
        if STUDY.fullmatch(name):
            if not data.startswith(b"\xff\xd8\xff") or not data.endswith(b"\xff\xd9"):
                raise ValueError(f"Missing JPEG signature or end marker: {name}")
        elif not data.decode("utf-8").strip():
            raise ValueError(f"Empty file: {name}")
        return data

    files = {name: read(name) for name in ("SKILL.md", "agents/openai.yaml")}
    version, body, icons = metadata(
        files["SKILL.md"].decode(), files["agents/openai.yaml"].decode()
    )
    for icon in sorted(icons):
        files[icon] = read(icon)
    if (root / "references").is_symlink():
        raise ValueError("references must not be a symlink")
    notes = {p.relative_to(root).as_posix() for p in (root / "references").glob("*.md")}
    direct = local_links("SKILL.md", body)
    if missing := direct - notes - files.keys():
        raise ValueError(f"SKILL.md links outside the bundle: {sorted(missing)}")
    if not notes:
        raise ValueError("Missing references/*.md")
    if orphaned := notes - direct:
        raise ValueError(f"References not linked directly by SKILL.md: {sorted(orphaned)}")
    for name in sorted(notes):
        files[name] = read(name)
        linked = local_links(name, files[name].decode()) - notes - files.keys()
        studies = {path for path in linked if STUDY.fullmatch(path)}
        if missing := linked - studies:
            raise ValueError(f"{name} links outside the bundle: {sorted(missing)}")
        for study in sorted(studies):
            files[study] = read(study)
    return version, {f"{NAME}/{name}": data for name, data in files.items()}


def verify(archive: Path, files: dict[str, bytes]) -> None:
    """Compare each member in memory. Never extract an archive under inspection."""
    with ZipFile(archive) as package:
        members = package.namelist()
        if len(members) != len(set(members)):
            raise ValueError("Duplicate ZIP members")
        if set(members) != files.keys():
            raise ValueError(
                f"Unexpected or missing ZIP members: {sorted(set(members) ^ files.keys())}"
            )
        for info in package.infolist():
            expected = files[info.filename]
            if stat.S_IFMT(info.external_attr >> 16) not in (0, stat.S_IFREG):
                raise ValueError(f"Not a regular file: {info.filename}")
            if info.file_size != len(expected) or package.read(info) != expected:
                raise ValueError(f"Content mismatch: {info.filename}")


def build(root: Path, version: str, files: dict[str, bytes]) -> Path:
    target = root / ".tmp" / f"{NAME}-{version}.zip"
    if target.parent.is_symlink() or target.is_symlink():
        raise ValueError(f"Refusing symlinked output: {target}")
    target.parent.mkdir(exist_ok=True)
    with TemporaryDirectory(dir=target.parent) as staging:
        candidate = Path(staging) / target.name
        with ZipFile(candidate, "w") as package:
            for name in sorted(files):
                # Keep host metadata and checkout timestamps out of the artifact.
                info = ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
                info.create_system = 3
                info.external_attr = (stat.S_IFREG | 0o644) << 16
                package.writestr(info, files[name], compress_type=ZIP_DEFLATED, compresslevel=9)
        verify(candidate, files)
        candidate.replace(target)
    return target


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group()
    action.add_argument(
        "--build", action="store_true", help="Write and verify a versioned ZIP in .tmp/"
    )
    action.add_argument(
        "--verify", type=Path, metavar="ZIP", help="Compare a ZIP with this checkout"
    )
    args = parser.parse_args()
    try:
        version, files = collect(ROOT)
        archive = args.verify
        if args.build:
            archive = build(ROOT, version, files)
        elif archive:
            verify(archive, files)
        print(f"Validated {NAME} {version} ({len(files)} files)")
        if archive:
            digest = hashlib.sha256()
            with archive.open("rb") as stream:
                while block := stream.read(65536):
                    digest.update(block)
            print(f"SHA256 {digest.hexdigest()}  {archive}")
    except (ValueError, OSError, RuntimeError, BadZipFile, zlib.error, yaml.YAMLError) as exc:
        parser.exit(1, f"Bundle check failed: {exc}\n")


if __name__ == "__main__":
    main()
