import {test, expect} from "@playwright/test";
import {dragAndDrop, watchErrors, expectNoErrors, card, zone, expectBoardAtRest, START, moved} from "./helpers.js";

// Every drop is "saved" and comes back 100ms later as new data, which rebuilds every zone from an $effect. So each
// drag in this test starts on a board that an effect has just rebuilt.
test("Board: a rebuild after every drop, eight drags in a row", async ({page}) => {
    test.setTimeout(90_000);
    const errors = watchErrors(page);
    await page.goto("/board.html?save=100");
    await expectBoardAtRest(page, START);
    const moves = [
        ["c4", "b2"],
        ["c9", "b3"],
        ["c1", "pool"],
        ["c4", "pool"],
        ["c8", "b1"],
        ["c9", "b1"],
        ["c3", "b3"],
        ["c1", "b2"]
    ];
    let layout = START;
    let rebuilds = await page.evaluate(() => window.__board.rebuilds);
    for (const [cardId, toZone] of moves) {
        const target = layout[toZone].length ? card(page, layout[toZone][0]) : zone(page, toZone);
        await dragAndDrop(page, card(page, cardId), target);
        layout = moved(layout, cardId, toZone);
        rebuilds++;
        await expect.poll(() => page.evaluate(() => window.__board.rebuilds), `rebuild after ${cardId} went to ${toZone}`).toBe(rebuilds);
        await expectBoardAtRest(page, layout);
    }
    expectNoErrors(errors);
});
