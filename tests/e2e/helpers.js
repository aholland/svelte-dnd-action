// The library notices where the dragged element is on a timer (at least ~107ms apart, longer with a longer
// flipDurationMs), so a drag has to move in steps and then rest, or the drop lands before the move was seen.
// Playwright's own locator.dragTo() is too fast for that.

const centre = box => ({x: box.x + box.width / 2, y: box.y + box.height / 2});

/**
 * Picks up `from` and carries it over `to`, leaving the mouse button DOWN so the caller can look at the
 * mid-drag state. Call drop() to finish.
 */
export async function dragOver(page, from, to, {restMs = 450} = {}) {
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
