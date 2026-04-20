function initVuePage(pageName, rootComponent) {
    frappe.pages[pageName].on_page_load = function(wrapper) {
        frappe.require(['/assets/nit_theme/js/vue.global.prod.js'], () => {
            const page = frappe.ui.make_app_page({
                parent: wrapper,
                title: '',
                single_column: true
            });

            const el = $(`<div id="${pageName}-app"></div>`).appendTo(page.body).get(0);

            const app = Vue.createApp(rootComponent);
            app.mount(el);

            // optional: global styling per page
            if (typeof applyCustomNITStyles === "function") {
                applyCustomNITStyles(pageName);
            }
        });
    };
}

window.initVuePage = initVuePage; // make it globally accessible
