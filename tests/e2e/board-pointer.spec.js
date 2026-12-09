import {test, expect} from "@playwright/test";
import {
    dragOver,
    drop,
    dragAndDrop,
    watchErrors,
    expectNoErrors,
    card,
    zone,
    grip,
    boardLog,
    boardReport,
    expectBoardAtRest,
    START,
    moved
} from "./helpers.js";

// Pointer drags on a board shaped like AuditTool's plan board (tests/app/BoardApp.svelte).
test.describe("Board: pointer drags", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/board.html");
        await expectBoardAtRest(page, START);
    });
    test.afterEach(() => expectNoErrors(errors));

    test("a card dragged to another block shows at its sorted slot and lands there", async ({page}) => {
        await dragOver(page, card(page, "c4"), card(page, "c5"));
        const mid = (await boardReport(page)).dom;
        expect(mid.bands.find(b => b.id === "b2").cards.map(c => [c.id, c.shadow])).toEqual([
            ["c2", false],
            ["c4", true],
            ["c5", false]
        ]);
        expect(mid.bands.find(b => b.id === "b1").cards.map(c => c.id)).toEqual(["c1", "c7"]);
        await drop(page);
        await expectBoardAtRest(page, moved(START, "c4", "b2"));
        const log = await boardLog(page);
        expect(log.every(e => e.infoId === "c4")).toBe(true);
        expect(log.filter(e => e.kind === "finalize").map(e => [e.zone, e.trigger])).toEqual([
            ["b2", "droppedIntoZone"],
            ["b1", "droppedIntoAnother"]
        ]);
    });

    // The pool's rows are created by the effect that builds the board, after the pool zone was mounted empty. On
    // Svelte 5.58.1+ (async off) the zone's update came before the rows existed, and they could not be dragged.
    test("a card that an effect created after mount drags at the first press", async ({page}) => {
        await dragAndDrop(page, card(page, "c9"), card(page, "c8"));
        await expectBoardAtRest(page, moved(START, "c9", "b3"));
    });

    // On the way from block 1 to block 3 the card passes over block 2, which makes room for it and then takes the
    // room back, so block 3 moves under the card after the card has stopped.
    test("a card carried past one block and held still over the next lands there", async ({page}) => {
        await dragOver(page, card(page, "c7"), card(page, "c8"));
        const mid = (await boardReport(page)).dom;
        expect(mid.bands.find(b => b.id === "b3").cards.map(c => [c.id, c.shadow])).toEqual([
            ["c7", true],
            ["c8", false]
        ]);
        await drop(page);
        await expectBoardAtRest(page, moved(START, "c7", "b3"));
    });

    test("a card goes to the pool and back to a block", async ({page}) => {
        await dragAndDrop(page, card(page, "c1"), card(page, "c6"));
        const afterFirst = moved(START, "c1", "pool");
        await expectBoardAtRest(page, afterFirst);
        await dragAndDrop(page, card(page, "c1"), card(page, "c8"));
        await expectBoardAtRest(page, moved(afterFirst, "c1", "b3"));
    });

    test("a card dropped outside every zone goes home", async ({page}) => {
        await dragOver(page, card(page, "c2"), page.getByTestId("outside"));
        await drop(page);
        await expectBoardAtRest(page, START);
        const finals = (await boardLog(page)).filter(e => e.kind === "finalize");
        expect(finals.map(e => [e.zone, e.trigger])).toEqual([["b2", "droppedOutsideOfAny"]]);
    });

    test("a card dropped in its own block changes nothing", async ({page}) => {
        await dragAndDrop(page, card(page, "c4"), card(page, "c7"));
        await expectBoardAtRest(page, START);
        await dragAndDrop(page, card(page, "c7"), card(page, "c1"));
        await expectBoardAtRest(page, START);
    });

    test("a card can be dropped into an emptied block", async ({page}) => {
        await dragAndDrop(page, card(page, "c8"), card(page, "c9"));
        const emptied = moved(START, "c8", "pool");
        await expectBoardAtRest(page, emptied);
        await dragAndDrop(page, card(page, "c5"), zone(page, "b3"));
        await expectBoardAtRest(page, moved(emptied, "c5", "b3"));
    });

    test("twelve drags in a row each land where they should", async ({page}) => {
        test.setTimeout(90_000);
        const moves = [
            ["c4", "b2"],
            ["c1", "pool"],
            ["c9", "b1"],
            ["c2", "b3"],
            ["c4", "b1"],
            ["c8", "pool"],
            ["c3", "b2"],
            ["c7", "b3"],
            ["c1", "b1"],
            ["c5", "pool"],
            ["c6", "b2"],
            ["c9", "b3"]
        ];
        let layout = START;
        for (const [cardId, toZone] of moves) {
            // aim at a card of the destination if it has one, else at the zone itself
            const target = layout[toZone].length ? card(page, layout[toZone][0]) : zone(page, toZone);
            await dragAndDrop(page, card(page, cardId), target);
            layout = moved(layout, cardId, toZone);
            await expectBoardAtRest(page, layout);
        }
        const log = await boardLog(page);
        for (const e of log) expect(e.suppliedIds).not.toContain("id:dnd-shadow-placeholder-0000");
    });

    test("a press right after a drop does no harm, and the next drag works", async ({page}) => {
        await dragOver(page, card(page, "c4"), card(page, "c5"));
        // drop and press again at once, while the drop animation is still running
        await page.mouse.up();
        const box = await card(page, "c1").boundingBox();
        await page.mouse.move(box.x + 20, box.y + 10);
        await page.mouse.down();
        await page.mouse.move(box.x + 60, box.y + 60, {steps: 5});
        await page.mouse.up();
        await page.waitForTimeout(600);
        const afterFirst = moved(START, "c4", "b2");
        await expectBoardAtRest(page);
        await dragAndDrop(page, card(page, "c7"), card(page, "c3"));
        const layout = await expectBoardAtRest(page);
        expect(layout.pool).toContain("c7");
        expect(layout.b2).toEqual(afterFirst.b2);
    });

    test("a quick flick, with no pause anywhere, leaves the board whole", async ({page}) => {
        for (const [from, to] of [
            ["c1", "c5"],
            ["c9", "c8"],
            ["c2", "c6"]
        ]) {
            const a = await card(page, from).boundingBox();
            const b = await card(page, to).boundingBox();
            await page.mouse.move(a.x + 20, a.y + 10);
            await page.mouse.down();
            await page.mouse.move(b.x + 20, b.y + 10, {steps: 4});
            await page.mouse.up();
            await page.waitForTimeout(500);
            await expectBoardAtRest(page);
        }
    });

    test("a block is dragged by its grip, at the first press, and keeps its cards", async ({page}) => {
        await dragAndDrop(page, grip(page, "b1"), grip(page, "b3"));
        const layout = await expectBoardAtRest(page);
        expect(Object.keys(layout)).toEqual(["b2", "b3", "b1", "pool"]);
        expect(layout).toEqual(START);
        const log = await boardLog(page);
        expect(log.filter(e => e.zone === "bands").every(e => e.infoId === "b1")).toBe(true);
        // cards still drag after their blocks moved
        await dragAndDrop(page, card(page, "c1"), card(page, "c2"));
        await expectBoardAtRest(page, moved(START, "c1", "b2"));
        await dragAndDrop(page, card(page, "c9"), card(page, "c7"));
        await expectBoardAtRest(page, moved(moved(START, "c1", "b2"), "c9", "b1"));
    });

    test("a block does not move when pressed anywhere but its grip", async ({page}) => {
        await dragAndDrop(page, page.locator('[data-band="b1"] .band-name'), grip(page, "b3"));
        const layout = await expectBoardAtRest(page, START);
        expect(Object.keys(layout)).toEqual(["b1", "b2", "b3", "pool"]);
        expect((await boardLog(page)).filter(e => e.zone === "bands")).toEqual([]);
    });

    test("blocks move up as well as down, several times", async ({page}) => {
        await dragAndDrop(page, grip(page, "b3"), grip(page, "b1"));
        expect(Object.keys(await expectBoardAtRest(page))).toEqual(["b3", "b1", "b2", "pool"]);
        await dragAndDrop(page, grip(page, "b1"), grip(page, "b2"));
        expect(Object.keys(await expectBoardAtRest(page))).toEqual(["b3", "b2", "b1", "pool"]);
        await dragAndDrop(page, grip(page, "b3"), grip(page, "b2"));
        expect(Object.keys(await expectBoardAtRest(page))).toEqual(["b2", "b3", "b1", "pool"]);
        await expectBoardAtRest(page, START);
    });
});
