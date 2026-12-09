import {test, expect} from "@playwright/test";
import {watchErrors, expectNoErrors, card, boardLog, expectBoardAtRest, START, moved} from "./helpers.js";

// Keyboard drags on the board: Enter or Space picks a card up and puts it down, the arrow keys move it within its
// zone (each press is a drop, and the board sorts the zone again), and Tab carries it to the next zone.
const focusedCard = page => page.evaluate(() => document.activeElement?.dataset.card ?? null);
const focusedZone = page => page.evaluate(() => document.activeElement?.closest("[data-zone]")?.dataset.zone ?? null);

// Each block has an input in its head, which is a tab stop of its own between the zones. The card stays held while
// the focus is on one, and follows the focus into the next zone.
async function tabToZone(page, zoneId, cardId, {back = false} = {}) {
    for (let press = 0; press < 6; press++) {
        await page.keyboard.press(back ? "Shift+Tab" : "Tab");
        await page.waitForTimeout(60);
        if ((await focusedZone(page)) === zoneId && (await focusedCard(page)) === cardId) return;
    }
    throw new Error(`Tab did not carry ${cardId} to ${zoneId}: the focus is in zone ${await focusedZone(page)}, on card ${await focusedCard(page)}`);
}

test.describe("Board: keyboard drags", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/board.html");
        await expectBoardAtRest(page, START);
    });
    test.afterEach(() => expectNoErrors(errors));

    test("arrow keys in a sorted zone leave the card where it belongs, and it stays held", async ({page}) => {
        await card(page, "c4").focus();
        await page.keyboard.press("Enter");
        for (const key of ["ArrowDown", "ArrowDown", "ArrowUp", "ArrowUp", "ArrowUp"]) {
            await page.keyboard.press(key);
            expect(await focusedCard(page), `focused card after ${key}`).toBe("c4");
        }
        await page.keyboard.press("Enter");
        await expectBoardAtRest(page, START);
        const log = await boardLog(page);
        expect(log.every(e => e.source === "keyboard" && e.infoId === "c4" && e.zone === "b1")).toBe(true);
        expect(log[0].trigger).toBe("dragStarted");
        expect(log[log.length - 1].trigger).toBe("dragStopped");
    });

    test("Tab carries the card from zone to zone, and Enter puts it down", async ({page}) => {
        await card(page, "c4").focus();
        await page.keyboard.press("Enter");
        for (const zoneId of ["b2", "b3", "pool"]) {
            await tabToZone(page, zoneId, "c4");
        }
        await tabToZone(page, "b3", "c4", {back: true});
        await page.keyboard.press("Enter");
        await expectBoardAtRest(page, moved(START, "c4", "b3"));
    });

    test("the card stays held while the focus is on an input between two zones", async ({page}) => {
        await card(page, "c4").focus();
        await page.keyboard.press("Enter");
        await page.keyboard.press("Tab");
        await expect.poll(() => page.evaluate(() => document.activeElement?.dataset.note ?? null)).toBe("b2");
        await page.keyboard.type("note");
        await expect(page.locator('[data-note="b2"]')).toHaveValue("note");
        // nothing has moved yet
        expect((await boardLog(page)).filter(e => e.kind === "finalize")).toEqual([]);
        await tabToZone(page, "b2", "c4");
        await page.keyboard.press("Enter");
        await expectBoardAtRest(page, moved(START, "c4", "b2"));
    });

    test("Space picks up and puts down as Enter does", async ({page}) => {
        await card(page, "c9").focus();
        await page.keyboard.press("Space");
        await tabToZone(page, "b3", "c9", {back: true});
        await page.keyboard.press("Space");
        await expectBoardAtRest(page, moved(START, "c9", "b3"));
    });

    test("Escape puts the card down where it is", async ({page}) => {
        await card(page, "c1").focus();
        await page.keyboard.press("Enter");
        await tabToZone(page, "b2", "c1");
        await page.keyboard.press("Escape");
        await expectBoardAtRest(page, moved(START, "c1", "b2"));
        // and a new drag can start
        await card(page, "c1").focus();
        await page.keyboard.press("Enter");
        await tabToZone(page, "b3", "c1");
        await page.keyboard.press("Enter");
        await expectBoardAtRest(page, moved(START, "c1", "b3"));
    });

    test("a click elsewhere puts the card down", async ({page}) => {
        await card(page, "c5").focus();
        await page.keyboard.press("Enter");
        await tabToZone(page, "b3", "c5");
        await page.getByTestId("outside").click();
        await expectBoardAtRest(page, moved(START, "c5", "b3"));
        const log = await boardLog(page);
        expect(log[log.length - 1].trigger).toBe("dragStopped");
    });

    test("cards that a rebuild added to a zone can be picked up with the keyboard", async ({page}) => {
        await page.evaluate(() => {
            window.__board.moveControl("c9", "b2");
            window.__board.moveControl("c8", null);
        });
        const layout = {b1: ["c1", "c4", "c7"], b2: ["c2", "c5", "c9"], b3: [], pool: ["c3", "c6", "c8"]};
        await expectBoardAtRest(page, layout);
        await card(page, "c9").focus();
        await page.keyboard.press("Enter");
        await tabToZone(page, "b3", "c9");
        await page.keyboard.press("Enter");
        await expectBoardAtRest(page, moved(layout, "c9", "b3"));
        await card(page, "c8").focus();
        await page.keyboard.press("Enter");
        await tabToZone(page, "b3", "c8", {back: true});
        await page.keyboard.press("Enter");
        await expectBoardAtRest(page, moved(moved(layout, "c9", "b3"), "c8", "b3"));
    });

    test("a rebuild in the middle of a keyboard drag that changes nothing shown keeps the card held", async ({page}) => {
        await card(page, "c4").focus();
        await page.keyboard.press("Enter");
        await page.evaluate(() => window.__board.renameBlock("b2", "Block two"));
        await expect(page.locator('[data-band="b2"] .band-name')).toHaveText("Block two");
        await expect.poll(() => focusedCard(page)).toBe("c4");
        await tabToZone(page, "b2", "c4");
        await page.keyboard.press("Enter");
        await expectBoardAtRest(page, moved(START, "c4", "b2"));
    });

    test("a rebuild in the middle of a keyboard drag that reorders the cards keeps the card held", async ({page}) => {
        await card(page, "c4").focus();
        await page.keyboard.press("Enter");
        await tabToZone(page, "b2", "c4");
        // block 2 is c2, c4, c5; reversed it is c5, c4, c2 and the pool c9, c6, c3: rows move in every zone
        await page.evaluate(() => window.__board.moveControl("c4", "b2"));
        await page.evaluate(() => window.__board.reverseControls());
        await expect.poll(() => focusedCard(page)).toBe("c4");
        expect(await focusedZone(page)).toBe("b2");
        await tabToZone(page, "b3", "c4");
        await page.keyboard.press("Enter");
        await expectBoardAtRest(page, {b1: ["c7", "c1"], b2: ["c5", "c2"], b3: ["c8", "c4"], pool: ["c9", "c6", "c3"]});
    });
});
