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
pnpm test:e2e   # Run Playwright browser tests (starts the demo server on port 5173; another
                # project's dev server on that port makes the run test the wrong app)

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
2. Run `pnpm build` to generate dist/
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
Reference in package.json as: `"svelte-dnd-action": "github:aholland/svelte-dnd-action#v0.9.81-aholland-1"`

To try a change before tagging, point the consuming project at this folder with a `file:` dependency.

## What the Fork Adds to Upstream

As of 0.9.81-aholland-1 (9 Dec 2026). Upstream has none of these:

- **`getOriginallySuppliedItemId(item)` and `SHADOW_BACKUP_ID_PROPERTY_NAME`.** In the fork the shadow item keeps the placeholder id (`SHADOW_PLACEHOLDER_ITEM_ID`) for the whole drag, and its real id is kept in `dndShadowBackupId`. Upstream gives the shadow its real id back just after the drag starts. Consumers that sort or look up by id mid-drag (AuditTool's plan board, MVP1's kanban) use `getOriginallySuppliedItemId`.
- **Generic id typings** (`TId`), so ids can be numbers.
- **Ids found with `in`** rather than `hasOwnProperty`, so getter and inherited ids pass validation.
- **Cache reset at drag start** (`resetIndexesCache`), for rows that changed size between drags.
- **Fixes for the Svelte 5.58.1 timing change** (upstream issue #713, sveltejs/svelte#19610, both open on 9 Dec 2026). When an `$effect` rewrites a mounted zone's items, Svelte 5.58.1 and later (async mode off) runs the action's `update` before the keyed each has moved its rows. The fork reads the dragged row's index from the DOM at drag start, and in both `pointerAction.js` and `keyboardAction.js` waits one microtask before choosing the shadow row or the grabbed row when the rows have not caught up. If upstream ships its own fix, take upstream's and check `tests/e2e/effect-sort.spec.js` still passes.
- **Build and tooling:** pnpm, vite, flat ESLint config (`eslint.config.js`, with upstream's `no-restricted-globals` rule ported into it), Playwright tests, and `dist/` committed so that GitHub package references work.

## Testing Approach

Cypress specs (`cypress/integration/`, from upstream) build their pages by hand, without Svelte, and cover the dispatcher, geometry, list utilities, styling, the pointer and keyboard actions, aria strings, drag handles, and zones in other windows.

Playwright specs (`tests/e2e/`, the fork's own) drive real Svelte 5 demo pages in `tests/app/`:
- `drag-and-drop.spec.js`, `drag-handles.spec.js` - basic reordering and drag handles
- `sorted-zones.spec.js` - zones re-sorted on every consider and finalize through `getOriginallySuppliedItemId`
- `effect-sort.spec.js` - a list whose items an `$effect` rewrites (the Svelte 5.58.1 cases, pointer and keyboard)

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