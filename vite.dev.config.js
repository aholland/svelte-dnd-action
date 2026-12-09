import {defineConfig} from "vite";
import {svelte} from "@sveltejs/vite-plugin-svelte";
import {resolve} from "path";

// SVELTE_ASYNC=1 compiles the demo pages with Svelte's experimental async mode on (SvelteKit 3 wants it on).
// The Playwright config starts one server of each kind, so each kind keeps its own dependency cache.
const asyncMode = process.env.SVELTE_ASYNC === "1";

export default defineConfig({
    plugins: [svelte({compilerOptions: {experimental: {async: asyncMode}}})],
    root: "tests/app",
    cacheDir: resolve(asyncMode ? "node_modules/.vite-demo-async" : "node_modules/.vite-demo"),
    define: {
        __SVELTE_ASYNC__: JSON.stringify(asyncMode)
    },
    server: {
        port: 5173
    }
});
