import {test, expect} from "@playwright/test";
import {dragOver, drop, dragAndDrop, watchErrors, expectNoErrors, row, rowsIn, expectNoDragLeftovers} from "./helpers.js";

const log = page => page.evaluate(() => window.__misc.log);

test.describe("Odd items and options", () => {
    let errors;
    test.beforeEach(async ({page}) => {
        errors = watchErrors(page);
        await page.goto("/misc.html");
    });
    test.afterEach(async ({page}) => {
        await expectNoDragLeftovers(page);
        expectNoErrors(errors);
    });

    test("items whose id is a getter on their class can be dragged", async ({page}) => {
        expect(await rowsIn(page, "getters")).toEqual(["g1", "g2", "g3", "g4"]);
        await dragAndDrop(page, row(page, "g1"), row(page, "g3"));
        let rows = await rowsIn(page, "getters");
        expect([...rows].sort()).toEqual(["g1", "g2", "g3", "g4"]);
        expect(rows.indexOf("g1")).toBeGreaterThanOrEqual(1);
        await dragAndDrop(page, row(page, "g4"), row(page, "g2"));
        rows = await rowsIn(page, "getters");
        expect([...rows].sort()).toEqual(["g1", "g2", "g3", "g4"]);
        const events = (await log(page)).filter(e => e.zone === "getters");
        expect(new Set(events.map(e => e.infoId))).toEqual(new Set([1, 4]));
        const finals = events.filter(e => e.kind === "finalize");
        for (const e of finals) expect([...e.ids].sort()).toEqual([1, 2, 3, 4]);
    });

    test("rows that changed height since the last drag are measured afresh", async ({page}) => {
        // tall rows first
        await dragAndDrop(page, row(page, "s1"), row(page, "s3"));
        let rows = await rowsIn(page, "sizes");
        expect(rows.indexOf("s1")).toBeGreaterThanOrEqual(1);
        // now small rows: everything is somewhere else
        await page.getByTestId("toggle-compact").click();
        const first = rows[0];
        const last = rows[rows.length - 1];
        await dragAndDrop(page, row(page, first), row(page, last));
        rows = await rowsIn(page, "sizes");
        expect([...rows].sort()).toEqual(["s1", "s2", "s3", "s4", "s5"]);
        expect(rows.indexOf(first)).toBeGreaterThanOrEqual(3);
        // and tall again
        await page.getByTestId("toggle-compact").click();
        const nowLast = rows[rows.length - 1];
        await dragAndDrop(page, row(page, nowLast), row(page, rows[0]));
        rows = await rowsIn(page, "sizes");
        expect([...rows].sort()).toEqual(["s1", "s2", "s3", "s4", "s5"]);
        expect(rows.indexOf(nowLast)).toBeLessThanOrEqual(1);
    });

    test("a zone with dragging disabled ignores a press, and drags again once enabled", async ({page}) => {
        await page.getByTestId("toggle-disabled").check();
        await dragAndDrop(page, row(page, "s2"), row(page, "s4"));
        expect(await rowsIn(page, "sizes")).toEqual(["s1", "s2", "s3", "s4", "s5"]);
        expect((await log(page)).filter(e => e.zone === "sizes")).toEqual([]);
        await page.getByTestId("toggle-disabled").uncheck();
        await dragAndDrop(page, row(page, "s2"), row(page, "s4"));
        const rows = await rowsIn(page, "sizes");
        expect(rows.indexOf("s2")).toBeGreaterThanOrEqual(2);
    });

    test("a zone that takes nothing from others refuses a row, and can still give one", async ({page}) => {
        await dragOver(page, row(page, "s1"), row(page, "k1"));
        expect(await rowsIn(page, "closed")).toEqual(["k1", "k2"]);
        await drop(page);
        expect(await rowsIn(page, "closed")).toEqual(["k1", "k2"]);
        expect(await rowsIn(page, "sizes")).toEqual(["s1", "s2", "s3", "s4", "s5"]);
        await dragAndDrop(page, row(page, "k2"), row(page, "s3"));
        expect(await rowsIn(page, "closed")).toEqual(["k1"]);
        expect(await rowsIn(page, "sizes")).toContain("k2");
    });

    test("a zone of another type takes no row", async ({page}) => {
        await dragAndDrop(page, row(page, "s2"), row(page, "o1"));
        expect(await rowsIn(page, "other")).toEqual(["o1", "o2"]);
        expect(await rowsIn(page, "sizes")).toEqual(["s1", "s2", "s3", "s4", "s5"]);
        await dragAndDrop(page, row(page, "o2"), row(page, "s3"));
        expect(await rowsIn(page, "other")).toEqual(["o1", "o2"]);
        expect(await rowsIn(page, "sizes")).toEqual(["s1", "s2", "s3", "s4", "s5"]);
    });
});
