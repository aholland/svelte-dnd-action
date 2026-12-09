import {test, expect} from "@playwright/test";

// Which copy of the library and which Svelte mode the demo pages were really built with: a run that was asked for
// the built library or for async mode must not quietly test something else.
test("the demo pages use the library and the Svelte mode this run asked for", async ({page}, testInfo) => {
    await page.goto("/board.html");
    const board = await page.evaluate(() => ({build: window.__board.build, async: window.__board.async}));
    expect(board.build).toBe(process.env.DND_TEST_DIST === "1" ? "dist" : "src");
    expect(board.async).toBe(testInfo.project.name === "async-on");
});
