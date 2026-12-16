"""Exercise the offline examples in one temporary Chromium profile. Requires Playwright."""

import argparse
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import Page, expect, sync_playwright

DOCS = Path(__file__).resolve().parents[1] / "docs"


def check_artwork(page: Page, selector: str, pseudo: str | None = None) -> None:
    """Load the image the page actually chose, including CSS-generated layers."""
    rendered = page.locator(selector).first.evaluate(
        r"""async (node, pseudo) => {
            const style = getComputedStyle(node, pseudo);
            const urls = [...style.backgroundImage.matchAll(/url\("([^"]+)"\)/g)];
            if (!urls.length || node.clientWidth === 0 || node.clientHeight === 0) return false;
            for (const [, src] of urls) {
                const img = new Image();
                img.src = src;
                await img.decode();
                if (img.naturalWidth === 0) return false;
            }
            return true;
        }""",
        pseudo,
    )
    if not rendered:
        raise AssertionError(f"Missing artwork on {selector} at {page.viewport_size}")


def check_actions(page: Page, *selectors: str) -> None:
    """These examples leave the hit area unboxed and paint smaller marks inside it."""
    failures = page.evaluate(
        """selectors => selectors.flatMap(selector => {
            const node = document.querySelector(selector);
            if (!node) return [selector + ' missing'];
            const {width, height} = node.getBoundingClientRect();
            const style = getComputedStyle(node);
            if (width < 43.99 || height < 43.99) return [selector + ' target ' + width + '×' + height];
            if (node.scrollWidth > node.clientWidth + 1) return [selector + ' clipped'];
            if (style.borderTopWidth !== '0px' || style.backgroundColor !== 'rgba(0, 0, 0, 0)')
                return [selector + ' boxed'];
            return [];
        })""",
        selectors,
    )
    if failures:
        size = page.evaluate("getComputedStyle(document.documentElement).fontSize")
        raise AssertionError(f"{page.url} at {page.viewport_size} with {size} type: {failures}")


def inspect_widths(page: Page, *actions: str) -> None:
    for width in (1280, 768, 390, 320):
        page.set_viewport_size({"width": width, "height": 780})
        for size in ("100%", "200%"):
            page.evaluate("(value) => document.documentElement.style.fontSize = value", size)
            clipped = page.evaluate(
                """() => {
                    const nodes = document.querySelectorAll(
                        'html, button, .caption, .words, .actions, fieldset, .side, .line'
                    );
                    return [...nodes].filter(element =>
                        element.clientWidth && element.scrollWidth > element.clientWidth + 1
                    ).map(element => element.id || element.className || element.tagName);
                }"""
            )
            if clipped:
                raise AssertionError(f"{page.url} at {width}px with {size} text: {clipped}")
            if actions:
                check_actions(page, *actions)
    page.evaluate("document.documentElement.style.fontSize = ''")


def specimen(page: Page) -> None:
    page.set_viewport_size({"width": 1249, "height": 830})
    page.goto((DOCS / "index.html").as_uri())
    slider = page.get_by_role("slider", name="色样展开角度")
    slider.press("Home")
    expect(page.locator("#cover")).to_have_attribute("transform", "rotate(0)")
    slider.press("End")
    expect(slider).to_have_attribute("aria-valuetext", "240 度")
    # Drag partway closed and cancel without committing a changed angle.
    point = page.locator("#cover").evaluate(
        "node => new DOMPoint(0, -100).matrixTransform(node.getScreenCTM()).toJSON()"
    )
    page.mouse.move(point["x"], point["y"])
    page.mouse.down()
    try:
        page.mouse.move(point["x"], point["y"] - 70, steps=4)
        expect(slider).not_to_have_value("240")
        page.keyboard.press("Escape")
        page.mouse.move(2, 2)
    finally:
        page.mouse.up()
    expect(slider).to_have_value("240")

    links = page.get_by_role("navigation").get_by_role("link")
    cover = page.locator("#cover use")
    for i, color in enumerate(("#ff5c2b", "#fbf9f4", "#1b1c1f", "#2449cb")):
        links.nth(i).hover()
        expect(cover).to_have_attribute("fill", color)
    page.mouse.move(1, 1)
    expect(cover).to_have_attribute("fill", "#ff4820")
    slider.press("Tab")
    expect(links.first).to_be_focused()
    expect(cover).to_have_attribute("fill", "#ff5c2b")

    trigger = page.locator(".manual")
    trigger.press("Enter")
    dialog = page.get_by_role("dialog", name="复制指令", exact=False)
    expect(dialog).to_be_visible()
    dialog.evaluate("n => Promise.all(n.getAnimations().map(a => a.finished))")
    inspect_widths(page, ".manual", ".close", ".command")
    for width, scale in ((320, 100), (390, 100), (768, 200), (320, 200)):
        page.set_viewport_size({"width": width, "height": 780})
        page.evaluate("z => document.documentElement.style.fontSize = z+'%'", scale)
        assert dialog.evaluate("""node => {
            const r = node.getBoundingClientRect();
            return r.x >= -1 && r.right <= innerWidth+1 && r.y >= -1 &&
                   r.bottom <= innerHeight+1 && node.scrollWidth <= node.clientWidth+1;
        }"""), (width, scale)
        if scale == 100:
            assert page.locator(".phrase, .manual").evaluate_all("""nodes =>
                nodes.every(el => el.matches('.manual') ? el.clientHeight <= 44 :
                    el.clientHeight <= parseFloat(getComputedStyle(el).lineHeight)+1)"""), width
    page.evaluate("document.documentElement.style.fontSize = ''")
    # Never write to the host clipboard.
    page.evaluate("""Object.defineProperty(navigator, 'clipboard', {configurable:true,
        value: {writeText: async text => {window.copied = text}}})""")
    commands = dialog.locator(".command")
    expect(commands).to_have_count(4)
    for i, task in enumerate(("新建网站", "评审页面", "精修界面", "旧站改版")):
        item = commands.nth(i)
        item.press("Enter")
        phrase = item.locator(".phrase").inner_text()
        assert page.evaluate("window.copied") == f"$design-craft {task}，{phrase}。"
        expect(dialog.get_by_role("status")).to_have_text(task + "指令已复制")
        expect(dialog.locator(".copied")).to_have_count(1)
    page.evaluate("() => {navigator.clipboard.writeText = async () => {throw Error('Denied')}}")
    commands.nth(1).click()
    manual = dialog.get_by_role("textbox")
    expect(manual).to_be_focused()
    expect(manual).to_have_value("$design-craft 评审页面，只提建议，不改代码。")
    assert manual.evaluate("n => !n.selectionStart && n.selectionEnd === n.value.length")
    page.keyboard.press("Escape")
    expect(trigger).to_be_focused()
    trigger.click()
    expect(manual).to_be_hidden()
    page.mouse.click(5, 5)
    expect(dialog).to_be_hidden()
    expect(trigger).to_be_focused()


def timing(page: Page) -> None:
    page.goto((DOCS / "cue-overlap.html").as_uri())
    slider = page.get_by_role("slider", name="第一句出点")
    earlier = page.get_by_role("button", name="提前 0.01 秒")
    later = page.get_by_role("button", name="推迟 0.01 秒")
    result = page.get_by_role("status")
    expect(result).to_have_text("重叠 0.40 秒")
    slider.press("End")
    expect(later).to_be_disabled()
    inspect_widths(page, ".stepper", "#earlier", "#later", "#align", "#reset", "#preview")
    slider.press("Home")
    expect(earlier).to_be_disabled()
    page.get_by_role("button", name="对齐下一句开头").click()
    expect(result).to_have_text("恰好衔接")
    expect(page.locator("#time")).to_have_text("14.00 s")
    expect(slider).to_have_attribute("aria-valuetext", "14.00 秒")
    slider.press("ArrowLeft")
    expect(result).to_have_text("间隔 0.01 秒")
    page.get_by_role("radio", name="调时").press("ArrowLeft")
    expect(page.get_by_role("heading")).to_have_accessible_name("两句对白")
    expect(slider).to_have_count(0)
    page.get_by_role("radio", name="校读").press("ArrowRight")
    expect(slider).to_have_value("13.99")
    later.click()
    later.press("Enter")
    expect(result).to_have_text("重叠 0.01 秒")
    expect(page.locator(".second")).to_contain_text("14.00 – 16.00 s")
    page.get_by_role("button", name="重置").click()
    expect(slider).to_have_value("14.4")
    # Test the exact cut without assuming the browser renders every hundredth of a second.
    preview = page.locator("#preview")
    for endpoint, instant, expected in (
        (14.4, 1399, [True, False]),
        (14.4, 1400, [True, True]),
        (14.4, 1440, [False, True]),
        (14, 1400, [False, True]),
        (13.99, 1399, [False, False]),
    ):
        shown = page.evaluate(
            """([endTime, at]) => {
                const input = document.getElementById('end');
                input.value = endTime;
                input.dispatchEvent(new Event('input'));
                document.getElementById('preview').click();
                previewAt(at);
                return [...document.querySelectorAll('.rehearsal span')].map(
                    el => el.getClientRects().length > 0 &&
                          getComputedStyle(el).visibility === 'visible'
                );
            }""",
            [endpoint, instant],
        )
        if shown != expected:
            raise AssertionError(f"Preview at {instant} with endpoint {endpoint}: {shown}")
    page.keyboard.press("Escape")
    expect(preview).to_have_accessible_name("预演 4 秒")
    preview.press("Enter")
    earlier.click()
    expect(preview).to_have_accessible_name("预演 4 秒")
    expect(slider).to_have_value("13.98")
    preview.press("Enter")
    expect(preview).to_have_accessible_name("停止预演")
    expect(preview).to_have_accessible_name("预演 4 秒", timeout=12000)
    expect(result).to_have_text("间隔 0.02 秒")


def paired_lines(page: Page) -> None:
    page.set_viewport_size({"width": 1280, "height": 780})
    page.goto((DOCS / "poem-variants.html").as_uri())
    draft = page.get_by_role("radio", name="乙版")
    save = page.locator("#save")
    status = page.locator("#status")
    expect(save).to_be_disabled()
    draft.check()
    page.locator('[data-line="a4"]').press("Enter")
    inspect_widths(page, "#save")
    for width, zoom in ((390, 100), (320, 200), (900, 150)):
        page.set_viewport_size({"width": width, "height": 780})
        starts = page.evaluate(
            """zoom => {
                document.documentElement.style.fontSize = zoom + '%';
                return [...document.querySelectorAll('.line')].map(
                    el => el.getBoundingClientRect().left
                );
            }""",
            zoom,
        )
        if max(starts) - min(starts) > 1:
            raise AssertionError(f"Verse starts diverge at {width}px and {zoom}%: {starts}")
    page.evaluate("document.documentElement.style.fontSize = ''")
    expect(page.locator('[data-line="b3"] .paired')).to_have_text("最后一枚月亮")
    expect(draft).to_be_checked()
    page.locator('[data-line="b3"]').click()
    expect(page.locator('[data-line^="a"] .paired')).to_have_text(["谁收起了", "最后一枚月亮"])
    expect(save).to_have_accessible_name("保存乙版为底稿")
    # Send two submissions in the same task, before any timed response can run.
    page.locator("form").evaluate("form => { form.requestSubmit(); form.requestSubmit(); }")
    expect(status).to_contain_text("保存失败")
    expect(draft).to_be_checked()
    page.get_by_role("button", name="重试保存乙版").press("Enter")
    expect(status).to_contain_text("已将乙版保存为工作底稿")
    expect(save).to_be_disabled()
    page.keyboard.press("Escape")
    expect(page.locator(".paired")).to_have_count(0)
    expect(draft).to_be_checked()


def relay(page: Page) -> None:
    page.goto((DOCS / "turn-relay.html").as_uri())
    form = page.locator("#signup")
    slots = page.get_by_role("radio")
    team = page.get_by_role("textbox", name="队名")
    submit = page.locator("#submit")
    for width, selected, size in ((390, 1, "100%"), (320, 2, "200%")):
        page.set_viewport_size({"width": width, "height": 780})
        page.evaluate("(value) => document.documentElement.style.fontSize = value", size)
        check_artwork(page, ".poster", "::before")
        expect(slots.nth(0)).to_be_disabled()
        submit.press("Enter")
        expect(team).to_have_attribute("aria-invalid", "true")
        if page.locator(".heat").evaluate_all(
            "items => items.some(x => x.scrollWidth > x.clientWidth + 1)"
        ):
            raise AssertionError(f"Start times overlap at {width}px with {size} text")
        first, alternative = slots.nth(selected), slots.nth(3 - selected)
        first.press("Space")
        team.fill("西岸接力队")
        form.evaluate("el => { el.requestSubmit(); el.requestSubmit(); }")
        expect(page.locator("#heat-error")).to_contain_text(first.input_value())
        expect(first).to_be_disabled()
        expect(alternative).to_be_focused()
        expect(alternative).not_to_be_checked()
        expect(team).to_have_value("西岸接力队")
        new_time = alternative.input_value()
        alternative.press("Space")
        expect(submit).to_have_accessible_name(f"确认改报 {new_time}")
        check_actions(page, "#submit")
        submit.press("Enter")
        expect(page.locator("#success-title")).to_be_focused()
        expect(page.locator("#result-team")).to_have_text("西岸接力队")
        expect(page.locator("#final-heat")).to_have_text(new_time)
        page.locator("#again").press("Enter")
        expect(first).to_be_enabled()
        expect(team).to_have_value("")


def deliveries(page: Page) -> None:
    page.set_viewport_size({"width": 1000, "height": 780})
    page.goto((DOCS / "delivery-checks.html").as_uri())
    note = page.get_by_role("textbox", name="结尾 A工作备注")
    note.fill("等复查")
    page.evaluate("document.documentElement.style.fontSize = '150%'")
    expect(page.locator(".extra #note")).to_be_visible()
    expect(note).to_be_focused()
    expect(note).to_have_value("等复查")
    page.evaluate("document.documentElement.style.fontSize = ''")
    expect(page.locator("#dock #note")).to_be_visible()
    for width in (390, 1200):
        page.set_viewport_size({"width": width, "height": 780})
        page.reload()
        check_artwork(page, ".thumb")
        if width == 1200:
            check_artwork(page, "#frame")
            if not page.evaluate(
                """() => {
                    const positions = [...document.querySelectorAll('.thumb')].map(
                        node => getComputedStyle(node).backgroundPosition
                    );
                    return positions.length === 8 && new Set(positions).size === 8 &&
                        positions[0] === getComputedStyle(document.getElementById('frame')).backgroundPosition;
                }"""
            ):
                raise AssertionError("The stills must be distinct and match the open file")
        page.locator('[data-filter="ready"]').click()
        page.locator("#all").check()
        expect(page.locator("#start")).to_have_accessible_name("重检所选 (2)")
        check_actions(page, "#clear", "#start")
        # Start editing before the response, regardless of browser transport latency.
        page.evaluate(
            """() => {
                const first = document.querySelector(".file");
                const field = document.querySelector("#note");
                document.querySelector("#start").click();
                if (first.getAttribute("aria-expanded") === "false") first.click();
                field.focus();
                field.value = "结尾";
                field.dispatchEvent(new Event("input", {bubbles: true}));
            }"""
        )
        expect(page.locator("#last")).to_contain_text("1 通过 · 1 仍异常")
        expect(note).to_be_focused()
        expect(note).to_be_in_viewport()
        expect(page.locator("#outsideReason")).to_contain_text("结尾 A")
        note.press("End")
        note.press("7")
        page.locator("#return").click()
        expect(page.locator("#showAll")).to_be_focused()
        page.locator("#showAll").press("Enter")
        if width == 390:
            page.get_by_role("button", name="查看结尾 A差异").click()
        expect(note).to_have_value("结尾7")
        expect(page.get_by_role("checkbox", name="选择结尾 A")).not_to_be_checked()
        expect(page.get_by_role("checkbox", name="选择结尾 B")).to_be_checked()
        page.locator("#start").press("Enter")
        expect(page.locator('[data-filter="pass"] span')).to_have_text("7")
        expect(page.locator("#start")).to_be_disabled()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--executable", type=Path, help="Path to a compatible Chromium binary")
    args = parser.parse_args()
    errors = []
    with TemporaryDirectory(prefix="design-craft-examples-") as profile, sync_playwright() as pw:
        print(f"Browser profile {profile}", flush=True)
        context = pw.chromium.launch_persistent_context(
            profile, executable_path=args.executable, offline=True, locale="zh-CN", headless=True
        )
        try:
            page = context.pages[0] if context.pages else context.new_page()
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
            page.set_default_timeout(30000)
            expect.set_options(timeout=15000)
            for example in (specimen, timing, paired_lines, relay, deliveries):
                example(page)
                if errors:
                    raise AssertionError(errors)
                print(f"Passed {example.__name__}")
        finally:
            context.close()


if __name__ == "__main__":
    main()
