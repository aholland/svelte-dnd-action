import {mount} from "svelte";
import ScrollApp from "./ScrollApp.svelte";

const app = mount(ScrollApp, {
    target: document.getElementById("app")
});

export default app;
