import {mount} from "svelte";
import ProbeApp from "./ProbeApp.svelte";

const app = mount(ProbeApp, {
    target: document.getElementById("app")
});

export default app;
