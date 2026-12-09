import {mount} from "svelte";
import EffectSortApp from "./EffectSortApp.svelte";

const app = mount(EffectSortApp, {
    target: document.getElementById("app")
});

export default app;
