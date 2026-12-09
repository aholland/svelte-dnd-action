import {expect} from "@playwright/test";

// The library notices where the dragged element is on a timer (at least ~107ms apart, longer with a longer
// flipDurationMs), so a drag has to move in steps and then rest, or the drop lands before the move was seen.
// Playwright's own locator.dragTo() is too fast for that.

const centre = box => ({x: box.x + box.width / 2, y: box.y + box.height / 2});

/**
 * Waits until nothing on the page is still sliding (animate:flip). A position read while a row is on its way
 * somewhere is not where the row will be, so every drag here starts from a page that has come to rest.
 */
export const animationsDone = page => page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));

/**
 * Picks up `from` and carries it over `to`, leaving the mouse button DOWN so the caller can look at the
 * mid-drag state. Call drop() to finish.
 */
export async function dragOver(page, from, to, {restMs = 450} = {}) {
    await animationsDone(page);
    const start = centre(await from.boundingBox());
    const end = centre(await to.boundingBox());
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    // past the library's 3px threshold, so the drag starts
    await page.mouse.move(start.x + 6, start.y + 6, {steps: 3});
    await page.waitForTimeout(150);
    await page.mouse.move(end.x, end.y, {steps: 15});
    await page.waitForTimeout(restMs);
}

export async function drop(page, {settleMs = 450} = {}) {
    await page.mouse.up();
    await page.waitForTimeout(settleMs);
}

export async function dragAndDrop(page, from, to, options) {
    await dragOver(page, from, to, options);
    await drop(page, options);
}

/** Collects uncaught errors and console errors of the page; give the returned array to expectNoErrors at the end. */
export function watchErrors(page) {
    const errors = [];
    page.on("pageerror", e => errors.push(`pageerror: ${e.message}`));
    page.on("console", m => {
        if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
    });
    return errors;
}
export function expectNoErrors(errors) {
    expect(errors, "errors on the page").toEqual([]);
}

/* ---- the board (tests/app/BoardApp.svelte) ---- */

export const card = (page, id) => page.locator(`[data-zone] > [data-card="${id}"]`);
export const zone = (page, id) => page.locator(`[data-zone="${id}"]`);
export const grip = (page, bandId) => page.locator(`[data-band="${bandId}"] [data-grip]`);
export const boardLog = page => page.evaluate(() => window.__board.log);

/** What the board shows and holds, and anything the library should have cleaned up or should not have hidden. */
export function boardReport(page) {
    return page.evaluate(() => {
        const shown = el => {
            const style = getComputedStyle(el);
            return style.visibility === "visible" && style.display !== "none" && el.getClientRects().length > 0;
        };
        const cardsOf = zoneEl => Array.from(zoneEl.children).map(c => ({id: c.dataset.card, shadow: c.dataset.shadow === "yes", shown: shown(c)}));
        const bandsZone = document.querySelector('[data-zone="bands"]');
        const dom = {
            bands: Array.from(bandsZone.children).map(b => ({
                id: b.dataset.band,
                shadow: b.dataset.shadow === "yes",
                shown: shown(b),
                cards: cardsOf(b.querySelector(".cards"))
            })),
            pool: cardsOf(document.querySelector('[data-zone="pool"]'))
        };
        const leftovers = [];
        if (document.getElementById("dnd-action-dragged-el")) leftovers.push("the floating dragged element");
        for (const attr of ["data-is-dnd-shadow-item-internal", "data-is-dnd-shadow-item-hint", "data-is-dnd-original-dragged-item"]) {
            const n = document.querySelectorAll(`[${attr}]`).length;
            if (n) leftovers.push(`${n} element(s) with ${attr}`);
        }
        return {dom, state: window.__board.state(), leftovers, rebuilds: window.__board.rebuilds, async: window.__board.async};
    });
}

const layoutOf = side => ({
    ...Object.fromEntries(side.bands.map(b => [b.id, b.cards.map(c => c.id)])),
    pool: side.pool.map(c => c.id)
});

/** The board's layout as {blockId: [card ids], ..., pool: [card ids]}, blocks in the order shown. */
export async function boardLayout(page) {
    return layoutOf((await boardReport(page)).dom);
}

/**
 * With no drag in progress: the page shows exactly what the app holds, every card is there once and can be seen,
 * nothing of a drag is left behind, and (if given) the layout is the expected one.
 */
export async function expectBoardAtRest(page, expected) {
    await animationsDone(page);
    const report = await boardReport(page);
    const problems = [...report.leftovers];
    const domLayout = layoutOf(report.dom);
    const stateLayout = layoutOf(report.state);
    if (JSON.stringify(domLayout) !== JSON.stringify(stateLayout)) {
        problems.push(`the page shows ${JSON.stringify(domLayout)} but the app holds ${JSON.stringify(stateLayout)}`);
    }
    const allCards = [...report.dom.bands.flatMap(b => b.cards), ...report.dom.pool];
    const ids = allCards.map(c => c.id).sort();
    const wanted = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"];
    if (JSON.stringify(ids) !== JSON.stringify(wanted)) problems.push(`the cards on the page are ${JSON.stringify(ids)}`);
    for (const c of allCards) {
        if (c.shadow) problems.push(`card ${c.id} is still a shadow`);
        if (!c.shown) problems.push(`card ${c.id} cannot be seen`);
    }
    for (const b of report.dom.bands) {
        if (b.shadow) problems.push(`block ${b.id} is still a shadow`);
        if (!b.shown) problems.push(`block ${b.id} cannot be seen`);
    }
    const stateIds = [...report.state.bands.flatMap(b => b.cards), ...report.state.pool, ...report.state.bands];
    for (const item of stateIds) {
        if (item.shadow || String(item.id).includes("dnd-shadow-placeholder")) problems.push(`the app still holds a shadow item (${item.id})`);
    }
    expect(problems, "problems with the board at rest").toEqual([]);
    if (expected) expect(domLayout).toEqual(expected);
    return domLayout;
}

export const START = {b1: ["c1", "c4", "c7"], b2: ["c2", "c5"], b3: ["c8"], pool: ["c3", "c6", "c9"]};

/** START with one card moved to another zone, cards kept in their fixed order. */
export function moved(layout, cardId, toZone) {
    const next = Object.fromEntries(Object.entries(layout).map(([z, cards]) => [z, cards.filter(c => c !== cardId)]));
    next[toZone] = [...next[toZone], cardId].sort();
    return next;
}

/* ---- plain lists (tests/app/ScrollApp.svelte, MiscApp.svelte) ---- */

export const row = (page, id) => page.locator(`[data-zone] > [data-row="${id}"]`);
export const rowsIn = (page, zoneId) => page.locator(`[data-zone="${zoneId}"]`).evaluate(el => Array.from(el.children).map(c => c.dataset.row));

/** With no drag in progress: nothing of a drag is left on the page and no row is hidden. */
export async function expectNoDragLeftovers(page) {
    const problems = await page.evaluate(() => {
        const found = [];
        if (document.getElementById("dnd-action-dragged-el")) found.push("the floating dragged element");
        for (const attr of ["data-is-dnd-shadow-item-internal", "data-is-dnd-shadow-item-hint", "data-is-dnd-original-dragged-item"]) {
            const n = document.querySelectorAll(`[${attr}]`).length;
            if (n) found.push(`${n} element(s) with ${attr}`);
        }
        for (const el of document.querySelectorAll("[data-zone] > *")) {
            if (getComputedStyle(el).visibility !== "visible") found.push(`row ${el.dataset.row ?? el.dataset.card} cannot be seen`);
        }
        return found;
    });
    expect(problems, "things a drag left behind").toEqual([]);
}

/* ---- touch, through the browser's own input pipeline ---- */

/** A finger pressed on `from`, slid to `to` in steps and lifted. Needs a context with hasTouch. */
export async function touchDragAndDrop(page, from, to, {restMs = 450, settleMs = 450} = {}) {
    const client = await page.context().newCDPSession(page);
    await animationsDone(page);
    const start = centre(await from.boundingBox());
    const end = centre(await to.boundingBox());
    const touch = (type, point) =>
        client.send("Input.dispatchTouchEvent", {type, touchPoints: point ? [{x: Math.round(point.x), y: Math.round(point.y)}] : []});
    await touch("touchStart", start);
    for (let i = 1; i <= 3; i++) await touch("touchMove", {x: start.x + 2 * i, y: start.y + 2 * i});
    await page.waitForTimeout(150);
    const steps = 15;
    for (let i = 1; i <= steps; i++) {
        await touch("touchMove", {x: start.x + ((end.x - start.x) * i) / steps, y: start.y + ((end.y - start.y) * i) / steps});
        await page.waitForTimeout(10);
    }
    await page.waitForTimeout(restMs);
    await touch("touchEnd");
    await page.waitForTimeout(settleMs);
    await client.detach();
}
