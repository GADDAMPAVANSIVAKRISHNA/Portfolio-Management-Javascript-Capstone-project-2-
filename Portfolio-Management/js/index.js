import { loadDashboard } from "../Midlayer/midlayer.js";
import { bindEvent } from "../Utilities/util.js";

bindEvent(document, "DOMContentLoaded", () => {
    loadDashboard();
});
