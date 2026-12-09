import {mount} from "svelte";
import SortedApp from "./SortedApp.svelte";

const app = mount(SortedApp, {
    target: document.getElementById("app")
});

export default app;
