<script>
    // Two zones whose cards are put back in one fixed order on EVERY consider and finalize, so the shadow
    // always sits at the slot the card will really occupy. The sort has to know the shadow's real id, which
    // mid-drag is not its `id` (that is a placeholder): this is what getOriginallySuppliedItemId is for.
    // Ids are numbers, to cover the fork's generic id typing as well.
    import {dndzone, getOriginallySuppliedItemId, SHADOW_ITEM_MARKER_PROPERTY_NAME} from "../../src/index.js";

    const FIXED_ORDER = [1, 2, 3, 4, 5, 6];
    const position = new Map(FIXED_ORDER.map((id, i) => [id, i]));
    const inFixedOrder = cards =>
        [...cards].sort((a, b) => position.get(getOriginallySuppliedItemId(a)) - position.get(getOriginallySuppliedItemId(b)));

    const card = id => ({id, name: `Card ${id}`});
    let zones = $state([
        {id: "a", cards: [1, 3, 5].map(card)},
        {id: "b", cards: [2, 4, 6].map(card)}
    ]);

    // every event, for the tests to read
    window.__dndLog = [];
    function record(kind, zone, e) {
        window.__dndLog.push({
            kind,
            zone: zone.id,
            trigger: e.detail.info.trigger,
            infoId: e.detail.info.id,
            ids: e.detail.items.map(c => c.id),
            suppliedIds: e.detail.items.map(c => getOriginallySuppliedItemId(c))
        });
    }
    function onConsider(zone, e) {
        record("consider", zone, e);
        zone.cards = inFixedOrder(e.detail.items);
    }
    function onFinalize(zone, e) {
        record("finalize", zone, e);
        zone.cards = inFixedOrder(e.detail.items);
    }
</script>

<div class="board">
    {#each zones as zone (zone.id)}
        <section
            use:dndzone={{items: zone.cards, type: "cards", flipDurationMs: 100}}
            onconsider={e => onConsider(zone, e)}
            onfinalize={e => onFinalize(zone, e)}
            class="zone"
            data-testid="zone-{zone.id}"
        >
            {#each zone.cards as c (c.id)}
                <div class="card" data-card={getOriginallySuppliedItemId(c)} data-shadow={c[SHADOW_ITEM_MARKER_PROPERTY_NAME] ? "yes" : "no"}>
                    {c.name}
                </div>
            {/each}
        </section>
    {/each}
</div>

<style>
    .board {
        display: flex;
        gap: 40px;
        padding: 40px;
        font-family: system-ui, sans-serif;
    }
    .zone {
        width: 240px;
        min-height: 320px;
        padding: 12px;
        border: 2px solid #ccc;
        background: #f6f6f6;
    }
    .card {
        height: 44px;
        line-height: 44px;
        padding: 0 12px;
        margin-bottom: 10px;
        border: 1px solid #999;
        background: white;
        user-select: none;
    }
</style>
