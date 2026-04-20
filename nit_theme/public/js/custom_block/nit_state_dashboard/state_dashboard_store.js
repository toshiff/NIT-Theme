import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
export const useStateDashboardStore = defineStore('state-dashboard-store', () => {

    demo_test = ref()
    current_dashboard = ref("Property")

    let loading_dashboard = ref(false)
    let dashboard_data = ref({})
    function get_dashboard() {
        loading_dashboard.value = true
        return frappe.call({
            method: "nit_theme.api.get_nit_dashboard",
            callback: function (r) {
                loading_dashboard.value = false
                if (r.message) {
                    dashboard_data.value = r.message
                } else {
                    dashboard_data.value = []
                    frappe.show_alert({
                        message: __('No Dashboard Data Found'),
                        indicator: 'red'
                    }, 5);
                }
            },
        });
    }

    function ping() {
        return frappe.call({
            method: "ping",
            callback: function (r) {
                if (r.message) {
                    frappe.show_alert({
                        message: __('Ping successful'),
                        indicator: 'green'
                    }, 5);
                } else {
                    frappe.show_alert({
                        message: __('Ping failed'),
                        indicator: 'red'
                    }, 5);
                }
            },
        });
    }

    return { demo_test, ping, get_dashboard, loading_dashboard, dashboard_data }
})