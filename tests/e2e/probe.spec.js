import {test, expect} from "@playwright/test";

// What Svelte does, with no drag and drop involved (tests/app/ProbeApp.svelte). The run prints, for this Svelte
// version and mode, whether a list's rows already matched the new items when its action was updated. The only thing
// asserted is what the library relies on: one microtask later they always do.
const steps = [
    ["rows created", ["a", "b", "c"]],
    ["rows reordered", ["c", "a", "b"]],
    ["a row removed and one added", ["c", "b", "d"]],
    ["all rows removed", []]
];

test("one microtask after an action's update, the rows match the items", async ({page}, testInfo) => {
    await page.goto("/probe.html");
    const about = await page.evaluate(() => ({svelte: window.__probe.svelte, async: window.__probe.async}));
    expect(about.async).toBe(testInfo.project.name === "async-on");
    const findings = [];
    for (const [how, setter] of [
        ["written directly", "setDirect"],
        ["written by an $effect", "setSource"]
    ]) {
        for (const [what, ids] of steps) {
            const before = await page.evaluate(() => window.__probe.log.length);
            await page.evaluate(([fn, list]) => window.__probe[fn](list), [setter, ids]);
            await page.waitForTimeout(50);
            const entries = (await page.evaluate(() => window.__probe.log)).slice(before);
            const list = setter === "setDirect" ? "direct" : "viaEffect";
            const mine = entries.filter(e => e.list === list);
            expect(mine.length, `${how}, ${what}: updates of the list`).toBeGreaterThan(0);
            const last = mine[mine.length - 1];
            expect(last.items, `${how}, ${what}: the items of the last update`).toBe(ids.join(","));
            expect(last.rowsAfterMicrotask, `${how}, ${what}: the rows one microtask after the update`).toBe(last.items);
            findings.push(`${how}, ${what}: ${last.rowsAtOnce === last.items ? "rows ready at update" : "ROWS LAG at update"}`);
        }
    }
    const summary = `Svelte ${about.svelte}, async ${about.async ? "on" : "off"}: ${findings.join("; ")}`;
    testInfo.annotations.push({type: "svelte timing", description: summary});
    console.log(`PROBE ${summary}`);
});
