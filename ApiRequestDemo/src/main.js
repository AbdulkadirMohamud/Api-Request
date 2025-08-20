import { createApp } from "vue";
import App from "./App.vue";
import loader from "./Components/Loader.vue";

const app = createApp(App);
app.component("Loader", loader);
app.mount("#app");
createApp(App).mount("#app");
