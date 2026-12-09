import {defineConfig, devices} from "@playwright/test";

// Every test runs twice: against demo pages compiled with Svelte's async mode off, and with it on.
// The two demo servers have ports of their own and must get them (--strictPort): if a port is taken the run fails
// at once, and a server that is already running is never reused. (The config used to reuse whatever answered on
// 5173, which was another project's dev server, and the tests then ran against the wrong app.)
const ASYNC_OFF_PORT = 5391;
const ASYNC_ON_PORT = 5392;
const demoServer = (port, asyncMode) => ({
    command: `pnpm exec vite --config vite.dev.config.js --port ${port} --strictPort`,
    env: {SVELTE_ASYNC: asyncMode ? "1" : "0"},
    url: `http://localhost:${port}`,
    reuseExistingServer: false
});

export default defineConfig({
    testDir: "./tests/e2e",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: 0,
    workers: process.env.CI ? 1 : undefined,
    // "list" prints results as they come; the html report is written but never served (serving it holds the run open)
    reporter: [["list"], ["html", {open: "never"}]],
    use: {
        trace: "retain-on-failure"
    },

    projects: [
        {
            name: "async-off",
            use: {...devices["Desktop Chrome"], baseURL: `http://localhost:${ASYNC_OFF_PORT}`}
        },
        {
            name: "async-on",
            use: {...devices["Desktop Chrome"], baseURL: `http://localhost:${ASYNC_ON_PORT}`}
        }
    ],

    webServer: [demoServer(ASYNC_OFF_PORT, false), demoServer(ASYNC_ON_PORT, true)]
});
