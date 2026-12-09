import {test, expect} from "@playwright/test";
import {dragOver, drop} from "./helpers.js";

// Zones that are re-sorted on every consider and finalize, using getOriginallySuppliedItemId for the shadow.
const cardsIn = (page, zone) =>
    page
        .getByTestId(`zone-${zone}`)
        .evaluate(el => Array.from(el.children).map(c => ({id: Number(c.dataset.card), shadow: c.dataset.shadow === "yes"})));
const idsIn = async (page, zone) => (await cardsIn(page, zone)).map(c => c.id);
const log = page => page.evaluate(() => window.__dndLog);

test.describe("Sorted zones (getOriginallySuppliedItemId)", () => {
    test.beforeEach(async ({page}) => {
        await page.goto("/sorted-zones.html");
        expect(await idsIn(page, "a")).toEqual([1, 3, 5]);
        expect(await idsIn(page, "b")).toEqual([2, 4, 6]);
    });

    test("a card dragged to another zone shows at its sorted slot mid-drag and lands there", async ({page}) => {
        // carry card 3 over the LAST card of zone b; its sorted slot there is second
        await dragOver(page, page.locator('[data-testid="zone-a"] [data-card="3"]'), page.locator('[data-testid="zone-b"] [data-card="6"]'));

        expect(await cardsIn(page, "b")).toEqual([
            {id: 2, shadow: false},
            {id: 3, shadow: true},
            {id: 4, shadow: false},
            {id: 6, shadow: false}
        ]);
        expect(await idsIn(page, "a")).toEqual([1, 5]);

        await drop(page);

        expect(await cardsIn(page, "b")).toEqual([
            {id: 2, shadow: false},
            {id: 3, shadow: false},
            {id: 4, shadow: false},
            {id: 6, shadow: false}
        ]);
        expect(await idsIn(page, "a")).toEqual([1, 5]);

        const events = await log(page);
        // every event names the dragged card by its real id
        expect(events.every(e => e.infoId === 3)).toBe(true);
        // wherever the shadow is in an event's items, its originally supplied id is the real one
        for (const e of events) {
            expect(e.suppliedIds).not.toContain("id:dnd-shadow-placeholder-0000");
        }
        // the finalize events carry no placeholder at all
        const finals = events.filter(e => e.kind === "finalize");
        expect(finals.length).toBeGreaterThan(0);
        for (const e of finals) {
            expect(e.ids).not.toContain("id:dnd-shadow-placeholder-0000");
        }
        expect(finals.find(e => e.zone === "b").ids).toContain(3);
    });

    test("a card dragged within its own zone goes back to its sorted slot", async ({page}) => {
        await dragOver(page, page.locator('[data-testid="zone-a"] [data-card="1"]'), page.locator('[data-testid="zone-a"] [data-card="5"]'));
        expect(await cardsIn(page, "a")).toEqual([
            {id: 1, shadow: true},
            {id: 3, shadow: false},
            {id: 5, shadow: false}
        ]);

        await drop(page);

        expect(await cardsIn(page, "a")).toEqual([
            {id: 1, shadow: false},
            {id: 3, shadow: false},
            {id: 5, shadow: false}
        ]);
        expect(await idsIn(page, "b")).toEqual([2, 4, 6]);
    });
});
