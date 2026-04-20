
frappe.call({
    method: 'nit_theme.api.get_nit_maintenance_mode',
    callback: function (response) {
        if (response.message) {
            settings = response.message;
            // Check if maintenance mode is enabled
            if (settings.enable_maintenance_mode == 1) {
                window.location.href = '/maintenance';
            }
        }
    }
});