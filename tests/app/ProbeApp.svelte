<script>
    // No drag and drop here: this page only records what Svelte itself does. An action on a list is told its new
    // items in `update`; the page writes down whether the keyed each's rows already matched those items at that
    // moment, and whether they did one microtask later. The library's fixes for Svelte 5.58.1 rest on the second.
    //
    // `direct` is written straight from the test (as an event handler would), `viaEffect` is written by an $effect
    // that copies `source` (as a page does that builds its lists from load data).
    import {untrack} from "svelte";

    let direct = $state([]);
    let source = $state([]);
    let viaEffect = $state([]);
    $effect(() => {
        const next = source.map(id => ({id}));
        untrack(() => (viaEffect = next));
    });

    const log = [];
    function watchRows(node, params) {
        const look = (when, {name, items}) => {
            const wanted = items.map(i => i.id).join(",");
            const rows = () => Array.from(node.children, c => c.dataset.id).join(",");
            const entry = {list: name, when, items: wanted, rowsAtOnce: rows(), rowsAfterMicrotask: null};
            log.push(entry);
            queueMicrotask(() => (entry.rowsAfterMicrotask = rows()));
        };
        look("mount", params);
        return {update: next => look("update", next)};
    }

    window.__probe = {
        log,
        svelte: __SVELTE_VERSION__,
        async: __SVELTE_ASYNC__,
        setDirect: ids => (direct = ids.map(id => ({id}))),
        setSource: ids => (source = ids)
    };
</script>

<ul use:watchRows={{name: "direct", items: direct}}>
    {#each direct as item (item.id)}
        <li data-id={item.id}>{item.id}</li>
    {/each}
</ul>

<ul use:watchRows={{name: "viaEffect", items: viaEffect}}>
    {#each viaEffect as item (item.id)}
        <li data-id={item.id}>{item.id}</li>
    {/each}
</ul>
