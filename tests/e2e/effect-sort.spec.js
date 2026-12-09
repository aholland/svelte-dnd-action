import {test, expect} from "@playwright/test";
import {dragAndDrop} from "./helpers.js";

// Upstream issue #713 / sveltejs/svelte#19610: an $effect re-sorts the items of a mounted zone. Since Svelte 5.58.1
// (async mode off) the action's update then runs before the keyed each has moved its rows.
const names = page => page.getByTestId("list").evaluate(el => Array.from(el.children).map(c => c.dataset.item));
const events = page => page.evaluate(() => window.__dndLog);
const ID = {Apple: 1, Banana: 2, Cherry: 3};

async function expectAllRowsShown(page) {
    await expect.poll(() => names(page)).toEqual(["Apple", "Banana", "Cherry"]);
    for (const name of ["Apple", "Banana", "Cherry"]) {
        await expect(page.getByTestId("list").locator(`[data-item="${name}"]`)).toBeVisible();
    }
}

test.describe("List sorted by an $effect", () => {
    test("pressing a row drags THAT row, drag after drag, and no row is lost", async ({page}) => {
        await page.goto("/effect-sort.html");
        await expectAllRowsShown(page);
        const list = page.getByTestId("list");

        // the effect sorted the list after mount: Apple is the first row
        await dragAndDrop(page, list.locator('[data-item="Apple"]'), list.locator('[data-item="Cherry"]'));
        const first = await events(page);
        expect(first.length).toBeGreaterThan(0);
        expect(first.map(e => e.infoId)).toEqual(first.map(() => ID.Apple));
        // the drop put Apple last, and the effect sorted the list again
        await expectAllRowsShown(page);

        await dragAndDrop(page, list.locator('[data-item="Banana"]'), list.locator('[data-item="Apple"]'));
        const second = (await events(page)).slice(first.length);
        expect(second.length).toBeGreaterThan(0);
        expect(second.map(e => e.infoId)).toEqual(second.map(() => ID.Banana));
        await expectAllRowsShown(page);
    });

    // Not fixed in this fork: when the effect rewrites the items in the MIDDLE of a drag, the zone marks the wrong
    // row as the shadow (it reads the rows before Svelte has moved them) and that row stays hidden after the drop.
    // Open upstream as isaacHagoel/svelte-dnd-action#713 and sveltejs/svelte#19610.
    test.fixme("an effect that re-sorts in the middle of a drag loses no row", async ({page}) => {
        await page.goto("/effect-sort.html?during-drag");
        await expectAllRowsShown(page);
        const list = page.getByTestId("list");
        await dragAndDrop(page, list.locator('[data-item="Apple"]'), list.locator('[data-item="Cherry"]'));
        await expectAllRowsShown(page);
    });
});
