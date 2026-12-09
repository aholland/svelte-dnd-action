<script>
    // Two long lists: one inside a box that scrolls, one far down a page that scrolls.
    // A row shows its label, never its id: mid-drag the shadow's id is a long placeholder, and as text it would wrap
    // and make the (hidden) shadow row taller than the others.
    import {dndzone, getOriginallySuppliedItemId} from "../../src/index.js";

    const rows = (prefix, n) => Array.from({length: n}, (_, i) => ({id: `${prefix}${i + 1}`, label: `${prefix}${i + 1}`}));
    let boxed = $state(rows("a", 30));
    let lower = $state(rows("z", 6));

    window.__lists = {log: []};
    const record = (zone, kind, e) =>
        window.__lists.log.push({zone, kind, trigger: e.detail.info.trigger, infoId: e.detail.info.id, ids: e.detail.items.map(i => i.id)});
</script>

<div class="box" data-testid="box">
    <div
        class="list"
        data-zone="boxed"
        use:dndzone={{items: boxed, type: "boxed", flipDurationMs: 100}}
        onconsider={e => {
            record("boxed", "consider", e);
            boxed = e.detail.items;
        }}
        onfinalize={e => {
            record("boxed", "finalize", e);
            boxed = e.detail.items;
        }}
    >
        {#each boxed as row (row.id)}
            <div class="row" data-row={getOriginallySuppliedItemId(row)}>{row.label}</div>
        {/each}
    </div>
</div>

<div class="spacer">a long way down</div>

<div
    class="list lower"
    data-zone="lower"
    use:dndzone={{items: lower, type: "lower", flipDurationMs: 100}}
    onconsider={e => {
        record("lower", "consider", e);
        lower = e.detail.items;
    }}
    onfinalize={e => {
        record("lower", "finalize", e);
        lower = e.detail.items;
    }}
>
    {#each lower as row (row.id)}
        <div class="row" data-row={getOriginallySuppliedItemId(row)}>{row.label}</div>
    {/each}
</div>
<div class="spacer short"></div>

<style>
    .box {
        width: 260px;
        height: 300px;
        margin: 20px;
        overflow-y: auto;
        border: 2px solid #888;
    }
    .list {
        padding: 6px;
        font-family: system-ui, sans-serif;
    }
    .lower {
        width: 260px;
        margin: 20px;
        border: 2px solid #888;
    }
    .row {
        height: 30px;
        line-height: 30px;
        padding: 0 8px;
        margin-bottom: 6px;
        border: 1px solid #999;
        background: #fafafa;
        user-select: none;
    }
    .spacer {
        height: 1500px;
        padding: 20px;
        color: #999;
    }
    .short {
        height: 400px;
    }
</style>
