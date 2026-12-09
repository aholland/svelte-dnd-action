import {mount} from "svelte";
import MiscApp from "./MiscApp.svelte";

const app = mount(MiscApp, {
    target: document.getElementById("app")
});

export default app;
