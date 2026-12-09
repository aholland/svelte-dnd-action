import {test, expect} from "@playwright/test";
import {dragOver, drop, dragAndDrop, watchErrors, expectNoErrors, card, zone, grip, boardReport, expectBoardAtRest, START, moved} from "./helpers.js";

// The plan page animates its blocks and cards for 300ms (flipDurationMs and animate:flip). The library then looks
// at the dragged element only every 321ms, and the drop animation takes 300ms, so everything here waits longer.
const SLOW = {restMs: 1000, settleMs: 900};

test.describe("Board: with 300ms flip animations", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/board.html?flip=300");
        await expectBoardAtRest(page, START);
    });
    test.afterEach(() => expectNoErrors(errors));

    test("a card shows at its sorted slot in another block and lands there", async ({page}) => {
        await dragOver(page, card(page, "c4"), card(page, "c5"), SLOW);
        const mid = (await boardReport(page)).dom;
        expect(mid.bands.find(b => b.id === "b2").cards.map(c => [c.id, c.shadow])).toEqual([
            ["c2", false],
            ["c4", true],
            ["c5", false]
        ]);
        await drop(page, SLOW);
        await expectBoardAtRest(page, moved(START, "c4", "b2"));
    });

    test("a card carried past one block and held still over the next lands there", async ({page}) => {
        await dragAndDrop(page, card(page, "c7"), card(page, "c8"), SLOW);
        await expectBoardAtRest(page, moved(START, "c7", "b3"));
    });

    test("eight drags in a row each land where they should", async ({page}) => {
        test.setTimeout(120_000);
        const moves = [
            ["c9", "b3"],
            ["c4", "b2"],
            ["c1", "pool"],
            ["c9", "b1"],
            ["c2", "b3"],
            ["c8", "pool"],
            ["c7", "b3"],
            ["c1", "b1"]
        ];
        let layout = START;
        for (const [cardId, toZone] of moves) {
            const target = layout[toZone].length ? card(page, layout[toZone][0]) : zone(page, toZone);
            await dragAndDrop(page, card(page, cardId), target, SLOW);
            layout = moved(layout, cardId, toZone);
            await expectBoardAtRest(page, layout);
        }
    });

    test("a drop released while the cards are still sliding lands where the shadow is", async ({page}) => {
        // carried over and released after one look by the library, with the 300ms slide still running
        await dragOver(page, card(page, "c1"), card(page, "c6"), {restMs: 380});
        const mid = (await boardReport(page)).dom;
        const shadowZone = mid.pool.some(c => c.shadow) ? "pool" : mid.bands.find(b => b.cards.some(c => c.shadow))?.id;
        await drop(page, SLOW);
        const layout = await expectBoardAtRest(page);
        expect(layout[shadowZone ?? "b1"]).toContain("c1");
    });

    test("blocks are dragged by the grip, and cards drag after it", async ({page}) => {
        await dragAndDrop(page, grip(page, "b1"), grip(page, "b3"), SLOW);
        expect(Object.keys(await expectBoardAtRest(page, START))).toEqual(["b2", "b3", "b1", "pool"]);
        await dragAndDrop(page, grip(page, "b3"), grip(page, "b2"), SLOW);
        expect(Object.keys(await expectBoardAtRest(page, START))).toEqual(["b3", "b2", "b1", "pool"]);
        await dragAndDrop(page, card(page, "c9"), card(page, "c7"), SLOW);
        await expectBoardAtRest(page, moved(START, "c9", "b1"));
    });

    test("after a rebuild that reorders blocks and cards, the pressed card is the one dragged", async ({page}) => {
        await page.evaluate(() => {
            window.__board.reverseBlocks();
            window.__board.reverseControls();
        });
        await page.waitForTimeout(500);
        await expectBoardAtRest(page, {b3: ["c8"], b2: ["c5", "c2"], b1: ["c7", "c4", "c1"], pool: ["c9", "c6", "c3"]});
        await dragAndDrop(page, card(page, "c7"), card(page, "c5"), SLOW);
        await expectBoardAtRest(page, {b3: ["c8"], b2: ["c7", "c5", "c2"], b1: ["c4", "c1"], pool: ["c9", "c6", "c3"]});
        await dragAndDrop(page, card(page, "c3"), card(page, "c8"), SLOW);
        await expectBoardAtRest(page, {b3: ["c8", "c3"], b2: ["c7", "c5", "c2"], b1: ["c4", "c1"], pool: ["c9", "c6"]});
    });
});
