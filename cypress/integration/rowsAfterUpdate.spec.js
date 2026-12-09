import {dndzone as pointerZone} from "../../src/pointerAction";
import {dndzone as keyboardZone} from "../../src/keyboardAction";
import {SHADOW_ELEMENT_ATTRIBUTE_NAME, SHADOW_ITEM_MARKER_PROPERTY_NAME, TRIGGERS} from "../../src/constants";

// Since Svelte 5.58.1 (async mode off), when an $effect rewrites a zone's items, the action's update runs BEFORE the
// keyed each has created, moved or removed its rows (isaacHagoel/svelte-dnd-action#713, sveltejs/svelte#19610).
// These specs play that order by hand: update first, then the rows change, then one microtask passes.
const svelteCatchesUp = () => Promise.resolve();

function makeRow(label) {
    const row = document.createElement("div");
    row.style.width = "50px";
    row.style.height = "20px";
    row.textContent = label;
    return row;
}
function makeZone(labels) {
    const zone = document.createElement("div");
    zone.style.width = "100px";
    zone.style.minHeight = "100px";
    const rows = labels.map(makeRow);
    rows.forEach(row => zone.appendChild(row));
    document.body.appendChild(zone);
    return {zone, rows};
}
function press(row) {
    row.dispatchEvent(new MouseEvent("mousedown", {button: 0, clientX: 5, clientY: 5, bubbles: true, cancelable: true}));
    window.dispatchEvent(new MouseEvent("mousemove", {clientX: 10, clientY: 10, bubbles: true, cancelable: true}));
}
function release() {
    window.dispatchEvent(new MouseEvent("mouseup", {clientX: 10, clientY: 10, bubbles: true, cancelable: true}));
}
function considerEventsOf(zone) {
    const events = [];
    zone.addEventListener("consider", e => events.push(e.detail));
    return events;
}

describe("rows that change after the zone was updated", () => {
    const cleanups = [];
    afterEach(() => {
        cleanups.splice(0).forEach(cleanup => cleanup());
    });
    function track(zone, action) {
        cleanups.push(() => {
            action.destroy();
            zone.remove();
        });
    }

    describe("pointer", () => {
        it("lets rows be dragged that were created after the update that brought their items", () => {
            cy.then(async () => {
                const {zone} = makeZone([]);
                const action = pointerZone(zone, {items: [], dropAnimationDisabled: true});
                track(zone, action);
                const considers = considerEventsOf(zone);

                action.update({items: [{id: 1}, {id: 2}], dropAnimationDisabled: true});
                const rows = [makeRow("one"), makeRow("two")];
                rows.forEach(row => zone.appendChild(row));
                await svelteCatchesUp();

                press(rows[1]);
                expect(considers.map(d => [d.info.trigger, d.info.id])).to.deep.equal([[TRIGGERS.DRAG_STARTED, 2]]);
                release();
            });
        });

        it("drags the pressed row when the rows were reordered after the update that reordered their items", () => {
            cy.then(async () => {
                const {zone, rows} = makeZone(["one", "two", "three"]);
                const action = pointerZone(zone, {items: [{id: 1}, {id: 2}, {id: 3}], dropAnimationDisabled: true});
                track(zone, action);
                const considers = considerEventsOf(zone);

                action.update({items: [{id: 3}, {id: 1}, {id: 2}], dropAnimationDisabled: true});
                zone.insertBefore(rows[2], rows[0]);
                await svelteCatchesUp();

                press(rows[0]);
                expect(considers.map(d => [d.info.trigger, d.info.id])).to.deep.equal([[TRIGGERS.DRAG_STARTED, 1]]);
                release();
            });
        });

        it("does not take another row for the shadow when the shadow's item moved before its row did", () => {
            cy.then(async () => {
                const {zone, rows} = makeZone(["one", "two", "three"]);
                const options = {dropAnimationDisabled: true, morphDisabled: true};
                const action = pointerZone(zone, {items: [{id: 1}, {id: 2}, {id: 3}], ...options});
                track(zone, action);
                const considers = considerEventsOf(zone);

                press(rows[0]);
                // what a keyed each does with the items of the drag-started event: the shadow gets a row of its own
                const startItems = considers[0].items;
                const shadowRow = makeRow("shadow");
                zone.replaceChild(shadowRow, rows[0]);
                action.update({items: startItems, ...options});
                expect(shadowRow.hasAttribute(SHADOW_ELEMENT_ATTRIBUTE_NAME)).to.equal(true);

                // an effect moves the shadow's item one place down; the update comes before the row has moved
                const [shadowItem, two, three] = startItems;
                expect(shadowItem[SHADOW_ITEM_MARKER_PROPERTY_NAME]).to.equal(true);
                action.update({items: [two, shadowItem, three], ...options});
                expect(rows[1].hasAttribute(SHADOW_ELEMENT_ATTRIBUTE_NAME), "row two right after the update").to.equal(false);
                zone.insertBefore(rows[1], shadowRow);
                await svelteCatchesUp();

                expect(Array.from(zone.children).map(row => row.hasAttribute(SHADOW_ELEMENT_ATTRIBUTE_NAME))).to.deep.equal([false, true, false]);
                expect(rows[1].style.visibility).to.not.equal("hidden");
                expect(shadowRow.style.visibility).to.equal("hidden");
                release();
            });
        });
    });

    describe("keyboard", () => {
        function pressKey(row, key) {
            row.dispatchEvent(new KeyboardEvent("keydown", {key, bubbles: true, cancelable: true}));
        }

        it("lets rows be picked up that were created after the update that brought their items", () => {
            cy.then(async () => {
                const {zone} = makeZone([]);
                const action = keyboardZone(zone, {items: []});
                track(zone, action);
                const considers = considerEventsOf(zone);

                action.update({items: [{id: 1}, {id: 2}]});
                const rows = [makeRow("one"), makeRow("two")];
                rows.forEach(row => zone.appendChild(row));
                await svelteCatchesUp();

                expect(rows.map(row => row.tabIndex)).to.deep.equal([0, 0]);
                rows[1].focus();
                pressKey(rows[1], "Enter");
                expect(considers.map(d => [d.info.trigger, d.info.id])).to.deep.equal([[TRIGGERS.DRAG_STARTED, 2]]);
                pressKey(rows[1], "Enter");
            });
        });

        it("keeps hold of the grabbed row when its item moved before the row did", () => {
            cy.then(async () => {
                const {zone, rows} = makeZone(["one", "two", "three"]);
                const action = keyboardZone(zone, {items: [{id: 1}, {id: 2}, {id: 3}]});
                track(zone, action);
                const finals = [];
                zone.addEventListener("finalize", e => finals.push(e.detail));

                rows[0].focus();
                pressKey(rows[0], "Enter");
                // an effect moves the grabbed item one place down; the update comes before the row has moved
                action.update({items: [{id: 2}, {id: 1}, {id: 3}]});
                expect(document.activeElement, "focus right after the update").to.equal(rows[0]);
                zone.insertBefore(rows[1], rows[0]);
                await svelteCatchesUp();
                expect(document.activeElement, "focus once the rows have moved").to.equal(rows[0]);

                // the arrow key moves the grabbed item, not its neighbour
                pressKey(rows[0], "ArrowDown");
                expect(finals.map(d => [d.info.id, d.items.map(item => item.id)])).to.deep.equal([[1, [2, 3, 1]]]);
                pressKey(rows[0], "Enter");
            });
        });
    });
});
