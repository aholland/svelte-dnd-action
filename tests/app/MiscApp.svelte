<script>
    // Odd items and options:
    //  - "getters": items whose id comes from a getter on their class (as with data-access objects); upstream refuses
    //    them ("missing 'id' property"), the fork accepts them;
    //  - "sizes": rows that change height between drags (collapsed panels), with a button to do it;
    //  - "closed": a zone that takes nothing from other zones, and "other", a zone of another type;
    //  - a tick box that disables dragging in "sizes".
    // Rows show a label, never the id: mid-drag the shadow's id is a long placeholder that would wrap.
    import {dndzone, getOriginallySuppliedItemId} from "../../src/index.js";

    class Record {
        #id;
        constructor(id, name) {
            this.#id = id;
            this.name = name;
        }
        get id() {
            return this.#id;
        }
    }
    let getters = $state.raw([1, 2, 3, 4].map(n => new Record(n, `Record ${n}`)));
    const plain = ids => ids.map(id => ({id, label: id}));
    let sizes = $state(plain(["s1", "s2", "s3", "s4", "s5"]));
    let closed = $state(plain(["k1", "k2"]));
    let other = $state(plain(["o1", "o2"]));
    let compact = $state(false);
    let disabled = $state(false);

    window.__misc = {log: []};
    const record = (zone, kind, e) =>
        window.__misc.log.push({zone, kind, trigger: e.detail.info.trigger, infoId: e.detail.info.id, ids: e.detail.items.map(i => i.id)});
</script>

<div class="controls">
    <button data-testid="toggle-compact" onclick={() => (compact = !compact)}>rows: {compact ? "small" : "tall"}</button>
    <label><input type="checkbox" data-testid="toggle-disabled" bind:checked={disabled} /> dragging disabled in "sizes"</label>
</div>

<div class="columns">
    <div
        class="list"
        data-zone="getters"
        use:dndzone={{items: getters, type: "getters", flipDurationMs: 100}}
        onconsider={e => {
            record("getters", "consider", e);
            getters = e.detail.items;
        }}
        onfinalize={e => {
            record("getters", "finalize", e);
            getters = e.detail.items;
        }}
    >
        {#each getters as item (item.id)}
            <div class="row" data-row={typeof item.id === "number" ? `g${item.id}` : "shadow"}>{item.name ?? "…"}</div>
        {/each}
    </div>

    <div
        class="list"
        data-zone="sizes"
        use:dndzone={{items: sizes, type: "plain", flipDurationMs: 100, dragDisabled: disabled}}
        onconsider={e => {
            record("sizes", "consider", e);
            sizes = e.detail.items;
        }}
        onfinalize={e => {
            record("sizes", "finalize", e);
            sizes = e.detail.items;
        }}
    >
        {#each sizes as item (item.id)}
            <div class="row" class:tall={!compact} data-row={getOriginallySuppliedItemId(item)}>{item.label}</div>
        {/each}
    </div>

    <div
        class="list"
        data-zone="closed"
        use:dndzone={{items: closed, type: "plain", flipDurationMs: 100, dropFromOthersDisabled: true}}
        onconsider={e => {
            record("closed", "consider", e);
            closed = e.detail.items;
        }}
        onfinalize={e => {
            record("closed", "finalize", e);
            closed = e.detail.items;
        }}
    >
        {#each closed as item (item.id)}
            <div class="row" data-row={getOriginallySuppliedItemId(item)}>{item.label}</div>
        {/each}
    </div>

    <div
        class="list"
        data-zone="other"
        use:dndzone={{items: other, type: "another-type", flipDurationMs: 100}}
        onconsider={e => {
            record("other", "consider", e);
            other = e.detail.items;
        }}
        onfinalize={e => {
            record("other", "finalize", e);
            other = e.detail.items;
        }}
    >
        {#each other as item (item.id)}
            <div class="row" data-row={getOriginallySuppliedItemId(item)}>{item.label}</div>
        {/each}
    </div>
</div>

<style>
    .controls {
        padding: 12px 20px;
        font-family: system-ui, sans-serif;
    }
    .columns {
        display: flex;
        align-items: flex-start;
        gap: 24px;
        padding: 0 20px;
        font-family: system-ui, sans-serif;
    }
    .list {
        width: 180px;
        min-height: 120px;
        padding: 6px;
        border: 2px solid #888;
    }
    .row {
        height: 24px;
        line-height: 24px;
        padding: 0 8px;
        margin-bottom: 6px;
        border: 1px solid #999;
        background: #fafafa;
        user-select: none;
    }
    .tall {
        height: 64px;
        line-height: 64px;
    }
</style>
