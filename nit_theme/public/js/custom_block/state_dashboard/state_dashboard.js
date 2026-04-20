
import { createApp } from "vue";
import { createPinia } from "pinia";
import { useStateDashboardStore } from "./state_dashboard_store";
import StateDashboardComponent from "./StateDashboard.vue";

class StateDashboard {
    constructor({ wrapper }) {
        this.$wrapper = $(wrapper);
        this.init();
    }

    init() {
        this.setup_app();
    }

    setup_app() {
        // create a pinia instance
        let pinia = createPinia();

        // create a vue instance
        let app = createApp(StateDashboardComponent);
        SetVueGlobals(app);
        app.use(pinia);

        // create a store
        this.store = useStateDashboardStore();

        // mount the app
        this.$vue_app = app.mount(this.$wrapper.get(0));

    }
}

frappe.provide("frappe.ui");
frappe.ui.StateDashboard = StateDashboard;
export default StateDashboard;

