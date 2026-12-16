"""Run from the repository root with python3 -B -m unittest discover -s tests."""

import os
import unittest
import warnings
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from tools import bundle

SKILL = """---
name: design-craft
description: >
  A test skill.
metadata:
  version: "1.2.3"
---

| Task | Note |
| --- | --- |
| Inspect | [Review](references/review.md#start) |

`[example](ignored.md)`
"""

AGENT = """interface:
  display_name: "Design Craft"
  short_description: "Review a design in its context"
  default_prompt: "Use $design-craft for a critique."
policy:
  allow_implicit_invocation: true
"""


class CheckoutTest(unittest.TestCase):
    def test_installation_is_self_contained(self):
        version, files = bundle.collect(bundle.ROOT)
        with TemporaryDirectory() as temporary:
            installed = Path(temporary) / bundle.NAME
            for member, data in files.items():
                path = Path(temporary) / member
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(data)
            self.assertEqual(bundle.collect(installed), (version, files))

    def test_public_examples_and_instructions_resolve(self):
        for name in (
            "README.md",
            "tests/field-cases.md",
            "tests/first-take/README.md",
            "tests/transfer/README.md",
            "docs/sources.md",
            "docs/media/README.md",
        ):
            markdown = (bundle.ROOT / name).read_text(encoding="utf-8")
            for link in bundle.local_links(name, markdown):
                with self.subTest(source=name, link=link):
                    path = (bundle.ROOT / link).resolve()
                    self.assertTrue(path.is_relative_to(bundle.ROOT))
                    self.assertTrue(path.is_file())
                    self.assertGreater(path.stat().st_size, 0)


class BundleTest(unittest.TestCase):
    def setUp(self):
        temporary = TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        self.write("SKILL.md", SKILL)
        self.write("agents/openai.yaml", AGENT)
        self.note = self.write("references/review.md", "# Start\n\n[Source](https://example.org/)")

    def write(self, name, text):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
        return path

    def test_deterministic_and_installable_without_checkout_extras(self):
        for name in ("draft/SKILL.md", "tools/build.py", "docs/notes.md", "references/.DS_Store"):
            self.write(name, "local only")
        version, files = bundle.collect(self.root)
        archive = bundle.build(self.root, version, files)
        self.assertEqual(archive.name, "design-craft-1.2.3.zip")
        original = archive.read_bytes()
        with ZipFile(archive) as package:
            self.assertCountEqual(
                package.namelist(),
                [
                    "design-craft/SKILL.md",
                    "design-craft/agents/openai.yaml",
                    "design-craft/references/review.md",
                ],
            )
            self.assertEqual(
                package.read("design-craft/references/review.md"), self.note.read_bytes()
            )
        os.utime(self.note, (946684800, 946684800))
        rebuilt = bundle.build(self.root, *bundle.collect(self.root))
        self.assertEqual(rebuilt.read_bytes(), original)

    def test_same_size_reference_edit_breaks_verification(self):
        archive = bundle.build(self.root, *bundle.collect(self.root))
        self.note.write_bytes(self.note.read_bytes().replace(b"Start", b"Other"))
        with self.assertRaisesRegex(ValueError, "review.md"):
            bundle.verify(archive, bundle.collect(self.root)[1])

    def test_only_interface_icons_ship(self):
        self.write("assets/mark.svg", "<svg/>")
        self.write("assets/draft.svg", "<svg/>")
        self.write(
            "agents/openai.yaml",
            AGENT.replace("interface:", "interface:\n  icon_small: ./assets/mark.svg"),
        )
        _, files = bundle.collect(self.root)
        self.assertIn("design-craft/assets/mark.svg", files)
        self.assertNotIn("design-craft/assets/draft.svg", files)

    def test_only_linked_studies_ship_and_images_are_verified(self):
        study = self.write("assets/study-example.jpg", "")
        data = (bundle.ROOT / "assets/study-light.jpg").read_bytes()
        study.write_bytes(data)
        self.write("assets/study-other.jpg", "unlinked")
        self.note.write_text("[See the crop](../assets/study-example.jpg)")
        version, files = bundle.collect(self.root)
        self.assertEqual(files["design-craft/assets/study-example.jpg"], data)
        self.assertNotIn("design-craft/assets/study-other.jpg", files)
        archive = bundle.build(self.root, version, files)
        study.write_bytes(data[:-4] + b"xx" + data[-2:])
        with self.assertRaisesRegex(ValueError, "study-example.jpg"):
            bundle.verify(archive, bundle.collect(self.root)[1])

    def test_studies_cannot_link_private_files(self):
        self.note.write_text("[Study](../assets/study-example.jpg)")
        study = self.write("assets/study-example.jpg", "a note disguised as a jpeg")
        with self.assertRaisesRegex(ValueError, "JPEG"):
            bundle.collect(self.root)
        study.unlink()
        study.symlink_to(self.write("draft/private.jpg", "private"))
        with self.assertRaisesRegex(ValueError, "symlink"):
            bundle.collect(self.root)
        self.note.write_text("[Study](../draft/private.jpg)")
        with self.assertRaisesRegex(ValueError, "outside the bundle"):
            bundle.collect(self.root)

    def test_duplicate_missing_and_extra_members(self):
        _, files = bundle.collect(self.root)
        members = list(files.items())
        cases = [members[:-1], members + [("../outside", b"x")], members + [members[0]]]
        for entries in cases:
            with self.subTest(names=[name for name, _ in entries]):
                archive = self.root / "bad.zip"
                with warnings.catch_warnings(), ZipFile(archive, "w") as package:
                    warnings.filterwarnings("ignore", "Duplicate name:", UserWarning)
                    for name, content in entries:
                        package.writestr(name, content)
                with self.assertRaises(ValueError):
                    bundle.verify(archive, files)

    def test_rejects_invalid_inputs(self):
        for name, text in [
            ("SKILL.md", SKILL.replace("1.2.3", "../../bad")),
            ("SKILL.md", SKILL.replace("review.md", "missing.md")),
            ("SKILL.md", SKILL.replace("metadata:", "metadata:\n  short-description: Stale")),
            ("agents/openai.yaml", AGENT.replace("true", "false")),
            (
                "agents/openai.yaml",
                AGENT.replace("interface:", "interface:\n  icon_small: ./assets/missing.svg"),
            ),
            (
                "agents/openai.yaml",
                AGENT.replace("interface:", "interface:\n  icon_large: ./assets/../private.svg"),
            ),
            ("agents/openai.yaml", AGENT.replace("Review a design in its context", "Too short")),
            ("agents/openai.yaml", AGENT.replace("$design-craft", "$design-craft-other")),
            ("references/review.md", " \n"),
            ("references/review.md", "[Private](%2e%2e/draft/SKILL.md)"),
            ("references/review.md", "![Missing](image.png)"),
            ("references/orphan.md", "Not linked"),
        ]:
            with self.subTest(name=name, text=text):
                path = self.root / name
                previous = path.read_bytes() if path.is_file() else None
                try:
                    self.write(name, text)
                    with self.assertRaises(ValueError):
                        bundle.collect(self.root)
                finally:
                    if previous is None:
                        path.unlink()
                    else:
                        path.write_bytes(previous)

    def test_linked_file_cannot_be_a_symlink(self):
        hidden = self.write("draft/private.md", "Outside the bundle")
        self.note.unlink()
        self.note.symlink_to(hidden)
        with self.assertRaisesRegex(ValueError, "symlink"):
            bundle.collect(self.root)
