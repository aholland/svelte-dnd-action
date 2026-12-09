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
    boardLayout,
    boardReport,
    expectBoardAtRest,
    START,
    moved
} from "./helpers.js";

// The board is rebuilt from its data by an $effect, as a page is after its load data changes. Each rebuild rewrites
// the items of every mounted zone from an effect, which is the case Svelte 5.58.1 changed the timing of.
const rebuild = (page, call) => page.evaluate(call);

test.describe("Board: rebuilt from data while nothing is being dragged", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/board.html");
        await expectBoardAtRest(page, START);
    });
    test.afterEach(() => expectNoErrors(errors));

    test("after a rebuild that changes nothing shown, cards and blocks still drag", async ({page}) => {
        await rebuild(page, () => window.__board.renameBlock("b2", "Block two"));
        await expect(page.locator('[data-band="b2"] .band-name')).toHaveText("Block two");
        await expectBoardAtRest(page, START);
        await dragAndDrop(page, card(page, "c9"), card(page, "c8"));
        let layout = moved(START, "c9", "b3");
        await expectBoardAtRest(page, layout);
        await dragAndDrop(page, card(page, "c4"), card(page, "c5"));
        layout = moved(layout, "c4", "b2");
        await expectBoardAtRest(page, layout);
        await dragAndDrop(page, grip(page, "b1"), grip(page, "b3"));
        expect(Object.keys(await expectBoardAtRest(page))).toEqual(["b2", "b3", "b1", "pool"]);
    });

    test("after a rebuild that reorders the blocks, the pressed block is the one dragged", async ({page}) => {
        await rebuild(page, () => window.__board.reverseBlocks());
        expect(Object.keys(await expectBoardAtRest(page))).toEqual(["b3", "b2", "b1", "pool"]);
        // carried to the bottom of the last block (its last card), so that there is no doubt it goes to the end
        await dragAndDrop(page, grip(page, "b3"), card(page, "c7"));
        expect(Object.keys(await expectBoardAtRest(page))).toEqual(["b2", "b1", "b3", "pool"]);
        const bandEvents = (await boardLog(page)).filter(e => e.zone === "bands");
        expect(bandEvents.length).toBeGreaterThan(0);
        expect(bandEvents.every(e => e.infoId === "b3")).toBe(true);
        await dragAndDrop(page, card(page, "c1"), card(page, "c8"));
        await expectBoardAtRest(page, {b2: ["c2", "c5"], b1: ["c4", "c7"], b3: ["c1", "c8"], pool: ["c3", "c6", "c9"]});
    });

    test("after a rebuild that reorders the cards in every zone, the pressed card is the one dragged", async ({page}) => {
        await rebuild(page, () => window.__board.reverseControls());
        const reversed = {b1: ["c7", "c4", "c1"], b2: ["c5", "c2"], b3: ["c8"], pool: ["c9", "c6", "c3"]};
        await expectBoardAtRest(page, reversed);
        for (const [cardId, target, toZone] of [
            ["c7", "c5", "b2"],
            ["c3", "c8", "b3"],
            ["c1", "c9", "pool"]
        ]) {
            const before = (await boardLog(page)).length;
            await dragAndDrop(page, card(page, cardId), card(page, target));
            const events = (await boardLog(page)).slice(before);
            expect(events.length).toBeGreaterThan(0);
            expect(events.map(e => e.infoId)).toEqual(events.map(() => cardId));
            const layout = await expectBoardAtRest(page);
            expect(layout[toZone]).toContain(cardId);
        }
        await expectBoardAtRest(page, {b1: ["c4"], b2: ["c7", "c5", "c2"], b3: ["c8", "c3"], pool: ["c9", "c6", "c1"]});
    });

    test("cards that a rebuild adds to a zone drag at the first press", async ({page}) => {
        // c8 arrives in the pool, c9 in block 2, c3 in block 1: three rows created by the effect in mounted zones
        await rebuild(page, () => {
            window.__board.moveControl("c8", null);
            window.__board.moveControl("c9", "b2");
            window.__board.moveControl("c3", "b1");
        });
        let layout = {b1: ["c1", "c3", "c4", "c7"], b2: ["c2", "c5", "c9"], b3: [], pool: ["c6", "c8"]};
        await expectBoardAtRest(page, layout);
        await dragAndDrop(page, card(page, "c8"), zone(page, "b3"));
        layout = moved(layout, "c8", "b3");
        await expectBoardAtRest(page, layout);
        await dragAndDrop(page, card(page, "c9"), card(page, "c6"));
        layout = moved(layout, "c9", "pool");
        await expectBoardAtRest(page, layout);
        await dragAndDrop(page, card(page, "c3"), card(page, "c2"));
        layout = moved(layout, "c3", "b2");
        await expectBoardAtRest(page, layout);
    });

    test("several rebuilds one after another leave every card draggable", async ({page}) => {
        test.setTimeout(90_000);
        await rebuild(page, () => {
            window.__board.reverseControls();
            window.__board.reverseBlocks();
        });
        await rebuild(page, () => window.__board.reverseControls());
        await rebuild(page, () => window.__board.moveControl("c5", "b3"));
        let layout = {b3: ["c5", "c8"], b2: ["c2"], b1: ["c1", "c4", "c7"], pool: ["c3", "c6", "c9"]};
        await expectBoardAtRest(page, layout);
        // every card in turn goes to another zone
        const destinations = {c1: "pool", c2: "b1", c3: "b2", c4: "b3", c5: "pool", c6: "b1", c7: "b2", c8: "pool", c9: "b3"};
        for (const [cardId, toZone] of Object.entries(destinations)) {
            const target = layout[toZone].length ? card(page, layout[toZone][0]) : zone(page, toZone);
            await dragAndDrop(page, card(page, cardId), target);
            layout = moved(layout, cardId, toZone);
            await expectBoardAtRest(page, layout);
        }
    });
});

// A rebuild in the middle of a drag replaces every zone's items with fresh ones: the shadow is gone, and the dragged
// card is back in the zone the data has it in, while the library still carries it.
//  - Dropped without moving further: nothing lands, and the board shows what the data says. That is tested here.
//  - Carried on and dropped in another zone: the card ends up in BOTH zones.
//  - Carried back to the zone the data has it in and dropped: that zone holds the card twice, and Svelte's keyed each
//    fails with each_key_duplicate.
// The last two are what the library has always done (the old tag v0.9.67-aholland-1 and upstream too); they are not
// from Svelte's timing change. The library cannot tell this from a consumer that removes the shadow on purpose
// (copy on drag), so it is for the app not to rebuild its zones while a drag is in progress. They are kept as fixme
// tests that say what should happen.
test.describe("Board: rebuilt from data in the middle of a drag", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/board.html");
        await expectBoardAtRest(page, START);
    });

    const rebuilds = [
        ["nothing shown changes", () => window.__board.renameBlock("b2", "Block two"), START],
        [
            "the cards are reordered",
            () => window.__board.reverseControls(),
            {b1: ["c7", "c4", "c1"], b2: ["c5", "c2"], b3: ["c8"], pool: ["c9", "c6", "c3"]}
        ],
        [
            "another card moves",
            () => window.__board.moveControl("c9", "b2"),
            {b1: ["c1", "c4", "c7"], b2: ["c2", "c5", "c9"], b3: ["c8"], pool: ["c3", "c6"]}
        ],
        [
            "the dragged card itself moves",
            () => window.__board.moveControl("c4", "b3"),
            {b1: ["c1", "c7"], b2: ["c2", "c5"], b3: ["c4", "c8"], pool: ["c3", "c6", "c9"]}
        ],
        [
            "the blocks are reordered",
            () => window.__board.reverseBlocks(),
            {b3: ["c8"], b2: ["c2", "c5"], b1: ["c1", "c4", "c7"], pool: ["c3", "c6", "c9"]}
        ]
    ];
    for (const [name, call, afterRebuild] of rebuilds) {
        test(`dropped without moving further, the board shows what the data says (${name})`, async ({page}) => {
            await dragOver(page, card(page, "c4"), card(page, "c5"));
            await rebuild(page, call);
            await page.waitForTimeout(300);
            await drop(page);
            await expectBoardAtRest(page, afterRebuild);
            expectNoErrors(errors);
            // and the board is still usable
            await dragAndDrop(page, card(page, "c1"), card(page, "c6"));
            const layout = await expectBoardAtRest(page);
            expect(layout.pool).toContain("c1");
            expectNoErrors(errors);
        });

        test.fixme(`carried on and dropped in another zone, no card is in two places (${name})`, async ({page}) => {
            await dragOver(page, card(page, "c4"), card(page, "c5"));
            await rebuild(page, call);
            await page.waitForTimeout(300);
            const box = await zone(page, "pool").boundingBox();
            await page.mouse.move(box.x + box.width / 2, box.y + 40, {steps: 15});
            await page.waitForTimeout(450);
            await drop(page);
            await expectBoardAtRest(page);
            expectNoErrors(errors);
        });

        test.fixme(`carried back home and dropped, no card is in two places (${name})`, async ({page}) => {
            await dragOver(page, card(page, "c4"), card(page, "c5"));
            await rebuild(page, call);
            await page.waitForTimeout(300);
            const box = await zone(page, "b1").boundingBox();
            await page.mouse.move(box.x + box.width / 2, box.y + 20, {steps: 15});
            await page.waitForTimeout(450);
            await drop(page);
            await expectBoardAtRest(page);
            expectNoErrors(errors);
        });
    }
});
