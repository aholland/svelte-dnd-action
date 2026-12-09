<script>
    // A board shaped like AuditTool's plan board, which is the reason this fork exists:
    //  - blocks ("bands") are the items of one zone, and can only be dragged by their grip;
    //  - each block holds a zone of cards, and there is a pool zone beside them; cards move between all of these;
    //  - card zones are put back in one fixed order on EVERY consider and finalize, the shadow included, so the
    //    shadow sits where the card will really land (the sort needs getOriginallySuppliedItemId);
    //  - the zones are built from `data` by an $effect, as a page does from its load data, so a change to `data`
    //    rewrites the items of mounted zones from an effect.
    // Address parameters: ?save=<ms> makes a drop "save" after that many ms, which changes `data` and so rebuilds
    // the zones (possibly in the middle of the next drag). ?flip=<ms> sets flipDurationMs (default 100). ?debug turns
    // on the library's console output.
    import {dndzone, getOriginallySuppliedItemId, setDebugMode, SHADOW_ITEM_MARKER_PROPERTY_NAME, TRIGGERS} from "../../src/index.js";

    const params = new URLSearchParams(window.location.search);
    // ?debug turns on the library's own console output
    if (params.has("debug")) setDebugMode(true);
    const FLIP = params.has("flip") ? Number(params.get("flip")) : 100;
    const SAVE_MS = params.has("save") ? Number(params.get("save")) : null;

    let data = $state({
        blocks: [
            {id: "b1", name: "Block 1"},
            {id: "b2", name: "Block 2"},
            {id: "b3", name: "Block 3"}
        ],
        controls: [
            {id: "c1", blockId: "b1"},
            {id: "c2", blockId: "b2"},
            {id: "c3", blockId: null},
            {id: "c4", blockId: "b1"},
            {id: "c5", blockId: "b2"},
            {id: "c6", blockId: null},
            {id: "c7", blockId: "b1"},
            {id: "c8", blockId: "b3"},
            {id: "c9", blockId: null}
        ]
    });

    let columns = $state([]);
    let pool = $state([]);
    let rebuilds = $state(0);

    function buildFromData() {
        columns = data.blocks.map(b => ({
            id: b.id,
            name: b.name,
            cards: data.controls.filter(c => c.blockId === b.id).map(c => ({id: c.id, name: `Control ${c.id}`}))
        }));
        pool = data.controls.filter(c => c.blockId === null).map(c => ({id: c.id, name: `Control ${c.id}`}));
    }
    let loadedKey = "";
    $effect(() => {
        const key = JSON.stringify(data);
        if (key === loadedKey) return;
        loadedKey = key;
        buildFromData();
        rebuilds++;
    });

    const frameworkIdx = $derived(new Map(data.controls.map((c, i) => [c.id, i])));
    const inFrameworkOrder = cards =>
        [...cards].sort(
            (a, b) =>
                (frameworkIdx.get(getOriginallySuppliedItemId(a)) ?? Number.MAX_SAFE_INTEGER) -
                (frameworkIdx.get(getOriginallySuppliedItemId(b)) ?? Number.MAX_SAFE_INTEGER)
        );
    const isShadow = item => !!item[SHADOW_ITEM_MARKER_PROPERTY_NAME];

    const log = [];
    function record(kind, zone, e) {
        log.push({
            kind,
            zone,
            trigger: e.detail.info.trigger,
            source: e.detail.info.source,
            infoId: e.detail.info.id,
            ids: e.detail.items.map(i => i.id),
            suppliedIds: e.detail.items.map(i => getOriginallySuppliedItemId(i))
        });
    }

    // the "server": a drop that put a card in a zone is saved after SAVE_MS, and the save comes back as new data
    function save(controlId, blockId) {
        if (SAVE_MS === null) return;
        setTimeout(() => {
            data = {...data, controls: data.controls.map(c => (c.id === controlId ? {...c, blockId} : c))};
        }, SAVE_MS);
    }

    const dndOpts = {
        flipDurationMs: FLIP,
        type: "controls",
        dropTargetStyle: {},
        dropTargetClasses: ["dnd-can-drop"],
        morphDisabled: true,
        centreDraggedOnCursor: true
    };

    function onCol(col, e) {
        record("consider", col.id, e);
        col.cards = inFrameworkOrder(e.detail.items);
    }
    function onColFinal(col, e) {
        record("finalize", col.id, e);
        col.cards = inFrameworkOrder(e.detail.items);
        if (e.detail.info.trigger === TRIGGERS.DROPPED_INTO_ZONE) save(e.detail.info.id, col.id);
    }
    function onPool(e) {
        record("consider", "pool", e);
        pool = inFrameworkOrder(e.detail.items);
    }
    function onPoolFinal(e) {
        record("finalize", "pool", e);
        pool = inFrameworkOrder(e.detail.items);
        if (e.detail.info.trigger === TRIGGERS.DROPPED_INTO_ZONE) save(e.detail.info.id, null);
    }

    // Blocks drag only from the grip: the zone is drag-disabled until the grip's pointerdown arms it.
    let bandDrag = $state(false);
    let bandDragging = false;
    function armBandDrag() {
        bandDrag = true;
        window.addEventListener(
            "pointerup",
            () => {
                if (!bandDragging) bandDrag = false;
            },
            {once: true}
        );
    }
    function onBands(e) {
        record("consider", "bands", e);
        if (e.detail.info.trigger === TRIGGERS.DRAG_STARTED) bandDragging = true;
        columns = e.detail.items;
    }
    function onBandsFinal(e) {
        record("finalize", "bands", e);
        bandDrag = false;
        bandDragging = false;
        columns = e.detail.items;
    }

    // for the tests
    window.__board = {
        log,
        get rebuilds() {
            return rebuilds;
        },
        async: __SVELTE_ASYNC__,
        state: () => ({
            bands: columns.map(c => ({id: c.id, shadow: isShadow(c), cards: c.cards.map(k => ({id: k.id, shadow: isShadow(k)}))})),
            pool: pool.map(k => ({id: k.id, shadow: isShadow(k)}))
        }),
        // each of these changes `data`, so the effect rebuilds every zone
        renameBlock: (id, name) => (data = {...data, blocks: data.blocks.map(b => (b.id === id ? {...b, name} : b))}),
        reverseBlocks: () => (data = {...data, blocks: [...data.blocks].reverse()}),
        reverseControls: () => (data = {...data, controls: [...data.controls].reverse()}),
        moveControl: (id, blockId) => (data = {...data, controls: data.controls.map(c => (c.id === id ? {...c, blockId} : c))})
    };
</script>

<div class="page">
    <div
        class="bands"
        data-zone="bands"
        use:dndzone={{
            items: columns,
            type: "blocks",
            flipDurationMs: FLIP,
            dropTargetStyle: {},
            dragDisabled: !bandDrag,
            zoneTabIndex: -1,
            morphDisabled: true
        }}
        onconsider={onBands}
        onfinalize={onBandsFinal}
    >
        {#each columns as col (col.id)}
            <div class="band" data-band={getOriginallySuppliedItemId(col)} data-shadow={isShadow(col) ? "yes" : "no"}>
                <div class="band-head">
                    <span class="grip" data-grip onpointerdown={armBandDrag}>⠿</span>
                    <span class="band-name">{col.name}</span>
                </div>
                <div
                    class="cards"
                    data-zone={getOriginallySuppliedItemId(col)}
                    aria-label={col.name}
                    use:dndzone={{items: col.cards, ...dndOpts}}
                    onconsider={e => onCol(col, e)}
                    onfinalize={e => onColFinal(col, e)}
                >
                    {#each col.cards as c (c.id)}
                        <div class="card" data-card={getOriginallySuppliedItemId(c)} data-shadow={isShadow(c) ? "yes" : "no"} aria-label={c.name}>
                            {c.name}
                        </div>
                    {/each}
                </div>
            </div>
        {/each}
    </div>

    <div class="pool-side">
        <div class="band-head">Pool</div>
        <div class="cards pool" data-zone="pool" aria-label="Pool" use:dndzone={{items: pool, ...dndOpts}} onconsider={onPool} onfinalize={onPoolFinal}>
            {#each pool as c (c.id)}
                <div class="card" data-card={getOriginallySuppliedItemId(c)} data-shadow={isShadow(c) ? "yes" : "no"} aria-label={c.name}>
                    {c.name}
                </div>
            {/each}
        </div>
    </div>

    <div class="outside" data-testid="outside">not a zone</div>
</div>

<style>
    .page {
        display: flex;
        align-items: flex-start;
        gap: 30px;
        padding: 20px;
        font-family: system-ui, sans-serif;
        font-size: 14px;
    }
    .bands {
        width: 320px;
    }
    .band {
        margin-bottom: 12px;
        padding: 8px;
        border: 1px solid #888;
        background: #eef;
    }
    .band-head {
        height: 24px;
        line-height: 24px;
        margin-bottom: 6px;
        font-weight: 600;
    }
    .grip {
        display: inline-block;
        width: 24px;
        text-align: center;
        cursor: grab;
        user-select: none;
    }
    .cards {
        min-height: 40px;
        padding: 4px;
        background: #fff;
        border: 1px dashed #aaa;
    }
    .pool-side {
        width: 240px;
    }
    .pool {
        min-height: 300px;
    }
    .card {
        height: 30px;
        line-height: 30px;
        padding: 0 8px;
        margin-bottom: 6px;
        border: 1px solid #999;
        background: #fafafa;
        user-select: none;
    }
    .outside {
        width: 200px;
        height: 200px;
        padding: 8px;
        border: 1px dotted #ccc;
        color: #999;
    }
    :global(.dnd-can-drop) {
        outline: 2px solid #6a6;
    }
</style>
