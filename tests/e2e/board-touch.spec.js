import {test, expect} from "@playwright/test";
import {touchDragAndDrop, watchErrors, expectNoErrors, card, grip, boardLog, expectBoardAtRest, START, moved} from "./helpers.js";

// The board again, with a finger instead of a mouse.
test.use({hasTouch: true});

test.describe("Board: touch drags", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/board.html");
        await expectBoardAtRest(page, START);
    });
    test.afterEach(() => expectNoErrors(errors));

    test("a card is dragged to another block and to the pool by touch", async ({page}) => {
        await touchDragAndDrop(page, card(page, "c4"), card(page, "c5"));
        let layout = moved(START, "c4", "b2");
        await expectBoardAtRest(page, layout);
        await touchDragAndDrop(page, card(page, "c9"), card(page, "c8"));
        layout = moved(layout, "c9", "b3");
        await expectBoardAtRest(page, layout);
        await touchDragAndDrop(page, card(page, "c1"), card(page, "c6"));
        layout = moved(layout, "c1", "pool");
        await expectBoardAtRest(page, layout);
        const log = await boardLog(page);
        expect(log.every(e => e.source === "pointer")).toBe(true);
    });

    test("a block is dragged by its grip by touch", async ({page}) => {
        await touchDragAndDrop(page, grip(page, "b1"), grip(page, "b3"));
        const layout = await expectBoardAtRest(page, START);
        expect(Object.keys(layout)).toEqual(["b2", "b3", "b1", "pool"]);
        await touchDragAndDrop(page, card(page, "c7"), card(page, "c2"));
        await expectBoardAtRest(page, moved(START, "c7", "b2"));
    });
});
