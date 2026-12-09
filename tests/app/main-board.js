import {mount} from "svelte";
import BoardApp from "./BoardApp.svelte";

const app = mount(BoardApp, {
    target: document.getElementById("app")
});

export default app;
