import {test, expect} from "@playwright/test";
import {
    dragOver,
    drop,
    dragAndDrop,
    touchDragAndDrop,
    watchErrors,
    expectNoErrors,
    card,
    zone,
    grip,
    boardLog,
    expectBoardAtRest,
    START,
    moved
} from "./helpers.js";

const clicks = page => page.evaluate(() => window.__board.clicks);
const zonesThatCanTakeADrop = page => page.evaluate(() => Array.from(document.querySelectorAll(".dnd-can-drop")).map(z => z.dataset.zone));

test.describe("Board: view mode and edit mode", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
    });
    test.afterEach(() => expectNoErrors(errors));

    // The plan page opens in view mode. Its zones are filled by an effect while dragging is disabled, and enabled later.
    test("nothing drags in view mode; after edit mode is turned on, cards and blocks drag at the first press", async ({page}) => {
        await page.goto("/board.html?view");
        await expectBoardAtRest(page, START);
        await dragAndDrop(page, card(page, "c4"), card(page, "c5"));
        await dragAndDrop(page, card(page, "c9"), card(page, "c8"));
        await dragAndDrop(page, grip(page, "b1"), grip(page, "b3"));
        await expectBoardAtRest(page, START);
        expect(await boardLog(page)).toEqual([]);

        await page.getByTestId("editing").check();
        await dragAndDrop(page, card(page, "c9"), card(page, "c8"));
        let layout = moved(START, "c9", "b3");
        await expectBoardAtRest(page, layout);
        await dragAndDrop(page, card(page, "c4"), card(page, "c5"));
        layout = moved(layout, "c4", "b2");
        await expectBoardAtRest(page, layout);
        await dragAndDrop(page, grip(page, "b1"), grip(page, "b3"));
        expect(Object.keys(await expectBoardAtRest(page))).toEqual(["b2", "b3", "b1", "pool"]);

        await page.getByTestId("editing").uncheck();
        const before = (await boardLog(page)).length;
        await dragAndDrop(page, card(page, "c1"), card(page, "c3"));
        expect((await boardLog(page)).length).toBe(before);
    });

    test("a board rebuilt in view mode drags once edit mode is on", async ({page}) => {
        await page.goto("/board.html?view");
        await page.evaluate(() => {
            window.__board.moveControl("c8", null);
            window.__board.reverseBlocks();
        });
        const layout = {b3: [], b2: ["c2", "c5"], b1: ["c1", "c4", "c7"], pool: ["c3", "c6", "c8", "c9"]};
        await expectBoardAtRest(page, layout);
        await page.getByTestId("editing").check();
        await dragAndDrop(page, card(page, "c8"), zone(page, "b3"));
        await expectBoardAtRest(page, moved(layout, "c8", "b3"));
    });

    test("a board rebuilt in edit mode needs no other change before its new cards drag", async ({page}) => {
        await page.goto("/board.html");
        await page.evaluate(() => window.__board.moveControl("c8", null));
        const layout = {b1: ["c1", "c4", "c7"], b2: ["c2", "c5"], b3: [], pool: ["c3", "c6", "c8", "c9"]};
        await expectBoardAtRest(page, layout);
        await dragAndDrop(page, card(page, "c8"), card(page, "c2"));
        await expectBoardAtRest(page, moved(layout, "c8", "b2"));
    });
});

test.describe("Board: presses that are not drags", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/board.html");
        await expectBoardAtRest(page, START);
    });
    test.afterEach(() => expectNoErrors(errors));

    test("a click on a card is a click, not a drag", async ({page}) => {
        await card(page, "c4").click();
        await card(page, "c9").click();
        await card(page, "c9").click();
        expect(await clicks(page)).toEqual({c4: 1, c9: 2});
        expect(await boardLog(page)).toEqual([]);
        await expectBoardAtRest(page, START);
    });

    test("typing in an input inside a block works, and pressing on it does not drag the block", async ({page}) => {
        const note = page.locator('[data-note="b2"]');
        await note.click();
        await page.keyboard.type("two words");
        await expect(note).toHaveValue("two words");
        // a press on the input that then moves is a text selection, not a drag
        await dragAndDrop(page, note, grip(page, "b3"));
        expect(await boardLog(page)).toEqual([]);
        expect(Object.keys(await expectBoardAtRest(page, START))).toEqual(["b1", "b2", "b3", "pool"]);
        await expect(note).toHaveValue("two words");
    });

    test("pressing the grip and letting go without moving leaves the blocks alone, and cards still drag", async ({page}) => {
        const box = await grip(page, "b2").boundingBox();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.down();
        await page.mouse.up();
        await page.waitForTimeout(200);
        expect(await boardLog(page)).toEqual([]);
        // the blocks are disarmed again: a card press does not start a block drag
        await dragAndDrop(page, card(page, "c5"), card(page, "c8"));
        await expectBoardAtRest(page, moved(START, "c5", "b3"));
        expect((await boardLog(page)).filter(e => e.zone === "bands")).toEqual([]);
    });
});

test.describe("Board: what a drag looks like", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/board.html");
        await expectBoardAtRest(page, START);
    });
    test.afterEach(() => expectNoErrors(errors));

    test("while a card is dragged, the card zones are marked as able to take it, and only they; after the drop none is", async ({page}) => {
        expect(await zonesThatCanTakeADrop(page)).toEqual([]);
        await dragOver(page, card(page, "c4"), card(page, "c5"));
        expect((await zonesThatCanTakeADrop(page)).sort()).toEqual(["b1", "b2", "b3", "pool"]);
        await drop(page);
        expect(await zonesThatCanTakeADrop(page)).toEqual([]);
    });

    test("the floating card is centred on the pointer and keeps its size over a narrower zone", async ({page}) => {
        const original = await card(page, "c4").boundingBox();
        await dragOver(page, card(page, "c4"), card(page, "c6"));
        const target = await card(page, "c6").boundingBox();
        const floating = await page.locator("#dnd-action-dragged-el").boundingBox();
        expect(Math.round(floating.width)).toBe(Math.round(original.width));
        expect(Math.round(floating.height)).toBe(Math.round(original.height));
        // the pointer rests on the centre of c6, where c6 was when the drag began
        expect(Math.abs(floating.x + floating.width / 2 - (target.x + target.width / 2))).toBeLessThan(60);
        await drop(page);
        await expectBoardAtRest(page, moved(START, "c4", "pool"));
    });
});

test.describe("Board: taps", () => {
    test.use({hasTouch: true});
    test("a tap on a card is a click, not a drag, and a touch drag still works after it", async ({page}) => {
        const errors = watchErrors(page);
        await page.goto("/board.html");
        await card(page, "c4").tap();
        await card(page, "c9").tap();
        await expect.poll(() => clicks(page)).toEqual({c4: 1, c9: 1});
        expect(await boardLog(page)).toEqual([]);
        await touchDragAndDrop(page, card(page, "c4"), card(page, "c5"));
        await expectBoardAtRest(page, moved(START, "c4", "b2"));
        expectNoErrors(errors);
    });
});
