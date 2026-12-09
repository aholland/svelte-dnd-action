import {test, expect} from "@playwright/test";
import {dragOver, drop, dragAndDrop, watchErrors, expectNoErrors, row, rowsIn, expectNoDragLeftovers} from "./helpers.js";

const ALL = prefix => n => Array.from({length: n}, (_, i) => `${prefix}${i + 1}`);

test.describe("Lists that scroll", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/scroll.html");
    });
    test.afterEach(async ({page}) => {
        await expectNoDragLeftovers(page);
        expectNoErrors(errors);
    });

    test("a row is dragged inside a box that has been scrolled", async ({page}) => {
        await page.getByTestId("box").evaluate(el => (el.scrollTop = 400));
        await dragAndDrop(page, row(page, "a14"), row(page, "a17"));
        const rows = await rowsIn(page, "boxed");
        expect([...rows].sort()).toEqual(ALL("a")(30).sort());
        expect(rows.indexOf("a14")).toBeGreaterThan(rows.indexOf("a16"));
        expect(rows.indexOf("a14")).toBeLessThan(rows.indexOf("a19"));
        expect(rows.filter(r => r !== "a14")).toEqual(ALL("a")(30).filter(r => r !== "a14"));
        const events = await page.evaluate(() => window.__lists.log);
        expect(events.every(e => e.infoId === "a14")).toBe(true);
    });

    test("holding a row at the bottom edge of the box scrolls the box, and the drop lands further down", async ({page}) => {
        const box = page.getByTestId("box");
        const before = await box.evaluate(el => el.scrollTop);
        const edge = await box.boundingBox();
        const start = await row(page, "a2").boundingBox();
        await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
        await page.mouse.down();
        await page.mouse.move(start.x + start.width / 2 + 6, start.y + start.height / 2 + 6, {steps: 3});
        await page.waitForTimeout(150);
        await page.mouse.move(edge.x + edge.width / 2, edge.y + edge.height - 8, {steps: 15});
        await page.waitForTimeout(1500);
        const during = await box.evaluate(el => el.scrollTop);
        expect(during).toBeGreaterThan(before + 60);
        await drop(page);
        const rows = await rowsIn(page, "boxed");
        expect([...rows].sort()).toEqual(ALL("a")(30).sort());
        expect(rows.indexOf("a2")).toBeGreaterThan(6);
    });

    test("a row is dragged in a list far down a page that has been scrolled", async ({page}) => {
        await row(page, "z3").scrollIntoViewIfNeeded();
        expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(800);
        await dragAndDrop(page, row(page, "z1"), row(page, "z4"));
        let rows = await rowsIn(page, "lower");
        expect([...rows].sort()).toEqual(ALL("z")(6).sort());
        expect(rows.indexOf("z1")).toBeGreaterThanOrEqual(2);
        await dragAndDrop(page, row(page, "z6"), row(page, "z2"));
        rows = await rowsIn(page, "lower");
        expect([...rows].sort()).toEqual(ALL("z")(6).sort());
        expect(rows.indexOf("z6")).toBeLessThanOrEqual(2);
        const events = await page.evaluate(() => window.__lists.log.filter(e => e.zone === "lower"));
        expect(new Set(events.map(e => e.infoId))).toEqual(new Set(["z1", "z6"]));
    });

    test("a row is dragged from the top of the box, held, and dropped", async ({page}) => {
        await dragOver(page, row(page, "a1"), row(page, "a5"));
        const held = await rowsIn(page, "boxed");
        expect(held.length).toBe(30);
        await drop(page);
        const rows = await rowsIn(page, "boxed");
        expect([...rows].sort()).toEqual(ALL("a")(30).sort());
        expect(rows.indexOf("a1")).toBeGreaterThanOrEqual(3);
    });
});
