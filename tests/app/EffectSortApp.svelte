<script>
    // The case from upstream issue #713 (isaacHagoel/svelte-dnd-action) and sveltejs/svelte#19610:
    // the items arrive unsorted and an $effect sorts them after mount, as an app does after loading data.
    // From Svelte 5.58.1 (async mode off) the action's `update` runs before the keyed each has moved its rows.
    import {dndzone} from "../../src/index.js";

    let items = $state([
        {id: 3, name: "Cherry"},
        {id: 1, name: "Apple"},
        {id: 2, name: "Banana"}
    ]);

    const isSorted = list => list.every((item, i) => i === 0 || list[i - 1].name <= item.name);

    // By default the effect leaves the list alone while a drag is in progress and sorts it once the drag is over.
    // With ?during-drag in the address it also sorts in the middle of a drag (the upstream report's exact case).
    const sortDuringDrag = new URLSearchParams(window.location.search).has("during-drag");
    let dragging = $state(false);

    $effect(() => {
        if (dragging && !sortDuringDrag) return;
        if (!isSorted(items)) items = [...items].sort((a, b) => a.name.localeCompare(b.name));
    });

    window.__dndLog = [];
    function record(kind, e) {
        window.__dndLog.push({kind, trigger: e.detail.info.trigger, infoId: e.detail.info.id, ids: e.detail.items.map(i => i.id)});
    }
</script>

<ul
    use:dndzone={{items, flipDurationMs: 0}}
    onconsider={e => {
        record("consider", e);
        dragging = true;
        items = e.detail.items;
    }}
    onfinalize={e => {
        record("finalize", e);
        dragging = false;
        items = e.detail.items;
    }}
    data-testid="list"
>
    {#each items as item (item.id)}
        <li data-item={item.name}>{item.name}</li>
    {/each}
</ul>

<style>
    ul {
        width: 240px;
        margin: 40px;
        padding: 12px;
        list-style: none;
        border: 2px solid #ccc;
        font-family: system-ui, sans-serif;
    }
    li {
        height: 44px;
        line-height: 44px;
        padding: 0 12px;
        margin-bottom: 10px;
        border: 1px solid #999;
        background: white;
        user-select: none;
    }
</style>
