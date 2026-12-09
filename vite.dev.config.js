import {defineConfig} from "vite";
import {svelte} from "@sveltejs/vite-plugin-svelte";
import {resolve} from "path";
import {readFileSync} from "fs";

const svelteVersion = JSON.parse(readFileSync(resolve("node_modules/svelte/package.json"), "utf-8")).version;

// SVELTE_ASYNC=1 compiles the demo pages with Svelte's experimental async mode on (SvelteKit 3 wants it on).
// The Playwright config starts one server of each kind, so each kind keeps its own dependency cache.
const asyncMode = process.env.SVELTE_ASYNC === "1";
// DND_TEST_DIST=1 makes the demo pages use the built library (dist/index.mjs, which is what a consuming project
// gets) in place of src/index.js. Run `pnpm build` first.
const useDist = process.env.DND_TEST_DIST === "1";

export default defineConfig({
    plugins: [svelte({compilerOptions: {experimental: {async: asyncMode}}})],
    root: "tests/app",
    cacheDir: resolve(`node_modules/.vite-demo${asyncMode ? "-async" : ""}${useDist ? "-dist" : ""}`),
    resolve: {
        alias: useDist ? [{find: /^\.\.\/\.\.\/src\/index\.js$/, replacement: resolve("dist/index.mjs")}] : []
    },
    define: {
        __SVELTE_ASYNC__: JSON.stringify(asyncMode),
        __DND_BUILD__: JSON.stringify(useDist ? "dist" : "src"),
        __SVELTE_VERSION__: JSON.stringify(svelteVersion)
    },
    server: {
        port: 5173
    }
});
