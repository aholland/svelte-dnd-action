# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

svelte-dnd-action is a feature-complete drag and drop implementation for Svelte using a custom action. It's a production-ready library with no runtime dependencies that provides drag and drop functionality through Svelte actions rather than components.

## Key Commands

```bash
# Development
pnpm build      # Lint and build the library (creates dist/)
pnpm lint       # Run ESLint
pnpm format     # Format code with Prettier
pnpm test       # Run Cypress tests
pnpm test:e2e   # Run Playwright browser tests, each with Svelte's async mode off and on.
                # Starts two demo servers on ports 5391 and 5392, which must be free.
pnpm test:e2e:dist   # The same tests against the built library (dist/index.mjs), which is what a
                     # consuming project gets. Run pnpm build first.
scripts/svelte-matrix.sh 5.58.0 5.60.2   # The same tests against other Svelte versions, in a throwaway worktree

# Build outputs
# - dist/index.mjs (ES module)
# - dist/index.js (UMD)
# - dist/index.d.ts (TypeScript definitions)
```

## Architecture Overview

The library uses a modular architecture with three main interaction handlers:

1. **Core Action** (`src/action.js`)
   - Main `dndzone` action that transforms containers into drop zones
   - Delegates to pointer or keyboard actions based on interaction type
   - Manages configuration and state coordination

2. **Pointer Interactions** (`src/pointerAction.js`)
   - Handles mouse and touch drag operations
   - Creates shadow elements during drag
   - Manages drop zone detection and item movement
   - Key concepts: draggedElData, shadowElData, originDropZone

3. **Keyboard Interactions** (`src/keyboardAction.js`)
   - Provides accessible keyboard-based drag operations
   - Manages focus and aria attributes
   - Implements spatial navigation for item movement

## Critical Implementation Details

### Shadow Element System
- During drag, a "shadow" element represents the item's potential position
- Shadow items are marked with `isDndShadowItem` property
- The original element remains in DOM but hidden during drag
- Shadow elements must maintain original item properties for proper sorting

### Event System
- `consider` events fire during drag for preview updates
- `finalize` events fire on drop to commit changes
- Events include trigger type, item ID, and source (pointer/keyboard)

### Item Identification
- Items must have unique IDs (configurable via `overrideItemIdKeyNameBeforeInitialisingDndZones`)
- Default key is "id" but can be customized globally
- Shadow items require special handling to avoid duplicate ID conflicts

### Type System
- Drop zones can have types to restrict what can be dropped
- `--any--` is the default type allowing all items
- Type matching controls cross-zone transfers

## Versioning and Release Process

This fork uses a sequential versioning scheme:

**Version Format:** `UPSTREAM_VERSION-aholland-N`

**Example:** `0.9.81-aholland-1`
- `0.9.81` - Version from upstream forked library (isaacHagoel/svelte-dnd-action)
- `-aholland` - Fork identifier
- `-N` - Sequential release number (1, 2, 3, etc.)

**Release Steps:**
1. Make code changes
2. Run `pnpm build` to generate dist/, then `pnpm test`, `pnpm test:e2e` and `pnpm test:e2e:dist`
3. Bump the sequential number in `package.json`: `0.9.81-aholland-1` → `0.9.81-aholland-2`
4. Commit changes: `git add -A && git commit -m "feat: description"`
5. Create matching git tag: `git tag v0.9.81-aholland-2`
6. Push with tags: `git push && git push --tags`

**Version Guidelines:**
- Increment final number (e.g., `-1` → `-2`) for each release
- Only change base version (`0.9.81`) when bringing in a newer upstream version
- Reset sequential number to `-1` after bringing in a new upstream version
- Upstream 0.9.81 was brought in by merging `upstream/master` (9 Dec 2026); the one before (Nov 2025) was a rebase

**Peer Dependencies:**
The `peerDependencies` field in package.json carries upstream's own range:
```json
"peerDependencies": {
  "svelte": ">=3.23.0 || ^5.0.0-next.0"
}
```
From 24 Nov 2025 to 9 Dec 2026 it was pinned to exactly `5.43.7`, because drag and drop misbehaved in MVP1 on later Svelte versions. That problem was never reproduced here (upstream issue #677, closed without a reproduction), and the pin made consuming projects install a second, old Svelte. The fork is tested on Svelte 5.60.2.

**Consuming in Projects:**
Reference in package.json as: `"svelte-dnd-action": "github:aholland/svelte-dnd-action#v0.9.81-aholland-2"`

To try a change before tagging, point the consuming project at this folder with a `file:` dependency.

## What the Fork Adds to Upstream

As of 0.9.81-aholland-2 (10 Dec 2026). Upstream has none of these:

- **`getOriginallySuppliedItemId(item)` and `SHADOW_BACKUP_ID_PROPERTY_NAME`.** In the fork the shadow item keeps the placeholder id (`SHADOW_PLACEHOLDER_ITEM_ID`) for the whole drag, and its real id is kept in `dndShadowBackupId`. Upstream gives the shadow its real id back just after the drag starts. Consumers that sort or look up by id mid-drag (AuditTool's plan board, MVP1's kanban) use `getOriginallySuppliedItemId`.
- **Generic id typings** (`TId`), so ids can be numbers.
- **Ids found with `in`** rather than `hasOwnProperty`, so getter and inherited ids pass validation.
- **Cache reset at drag start** (`resetIndexesCache`), for rows that changed size between drags.
- **Fixes for the Svelte 5.58.1 timing change** (upstream issue #713, sveltejs/svelte#19610, both open on 9 Dec 2026). When an `$effect` rewrites a mounted zone's items, Svelte 5.58.1 and later (async mode off) runs the action's `update` before the keyed each has created, moved or removed its rows. Upstream then drags the wrong row, hides a real row, loses the keyboard focus, or leaves new rows with no listeners (a zone mounted empty and filled by an effect cannot be dragged from at all). The fork:
  - reads the dragged row's index from the DOM at drag start (`pointerAction.js`);
  - in both `pointerAction.js` and `keyboardAction.js`, looks at the rows again one microtask after every update and goes over them again if they changed (`syncRows`, `checkRowsOnceSettled`);
  - does not choose the shadow row or the grabbed row while the rows lag behind the items.

  With async mode on the fault does not appear. If upstream ships its own fix, take upstream's and check the Playwright tests still pass with async mode off.
- **A dragged element held still can enter a zone that moved under it** (`helpers/observer.js`). Upstream re-decides the zone only after the element has moved 10px, so a card carried past one block to the next and held still was in no zone and went home when dropped.
- **Build and tooling:** pnpm, vite, flat ESLint config (`eslint.config.js`, with upstream's `no-restricted-globals` rule ported into it), Playwright tests, and `dist/` committed so that GitHub package references work.

## Testing Approach

Cypress specs (`cypress/integration/`, from upstream) build their pages by hand, without Svelte, and cover the dispatcher, geometry, list utilities, styling, the pointer and keyboard actions, aria strings, drag handles, and zones in other windows.

Playwright specs (`tests/e2e/`, the fork's own) drive real Svelte 5 demo pages in `tests/app/`, each once with Svelte's async mode off and once with it on (the `async-off` and `async-on` projects in `playwright.config.js`):
- `drag-and-drop.spec.js`, `drag-handles.spec.js` - basic reordering and drag handles
- `sorted-zones.spec.js` - zones re-sorted on every consider and finalize through `getOriginallySuppliedItemId`
- `effect-sort.spec.js` - a list whose items an `$effect` rewrites (the Svelte 5.58.1 cases, pointer and keyboard)
- `board-*.spec.js` - a board shaped like AuditTool's plan board (`BoardApp.svelte`): blocks dragged by a grip, a sorted zone of cards in each, a pool, flip animations, and every zone built from data by an `$effect`. Pointer, keyboard and touch drags, view and edit mode, clicks and taps, rebuilds from data while idle and in the middle of a drag, a rebuild after every drop, and AuditTool's 300ms animation speed (`board-slow-flip`)
- `build.spec.js` - checks that the run is really using the library copy and Svelte mode it asked for
- `scroll.spec.js` - a scrolled box, auto-scroll, a list far down a scrolled page
- `misc.spec.js` - getter ids, rows that change height, disabled zones, zones that refuse drops

The board tests end with `expectBoardAtRest`: the page shows what the app holds, every card is there once and can be seen, and nothing of a drag is left behind.

Known and not fixed (kept as `test.fixme` in `board-reload.spec.js`): if the app replaces its zones' items in the middle of a pointer drag and the user carries on, the card ends up in two zones, or twice in one (Svelte's `each_key_duplicate`). Upstream and the old tags do the same. The app must not rebuild its zones while a drag is in progress.

Drags in Playwright must move in steps and then rest (`tests/e2e/helpers.js`): the library notices the dragged element on a timer, and `locator.dragTo()` drops before it has looked.

## Important Files

- `src/constants.js` - Shared constants and configuration
- `src/helpers/dispatcher.js` - Event creation and dispatching
- `src/helpers/styler.js` - DOM manipulation and styling
- `src/helpers/observer.js` - Intersection observation for auto-scrolling
- `typings/index.d.ts` - TypeScript definitions (copied to dist/ on build)

## Svelte 5 Documentation Access

When connected to the svelte-llm MCP server, you have access to comprehensive Svelte 5 and SvelteKit documentation. Here's how to use the available tools effectively:

### Available MCP Tools:

#### 1. list_sections
Use this FIRST to discover all available documentation sections. Returns a structured list with titles and paths.
When asked about Svelte or SvelteKit topics, ALWAYS use this tool at the start of the chat to find relevant sections.

#### 2. get_documentation
Retrieves full documentation content for specific sections. Accepts single or multiple sections.
After calling the list_sections tool, you MUST analyze the returned documentation sections and then use the get_documentation tool to fetch ALL documentation sections that are relevant for the user's task.