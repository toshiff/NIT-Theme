frappe.ui.form.ControlTableMultiSelect = class CustomControlTableMultiSelect extends (
    frappe.ui.form.ControlTableMultiSelect
) {
    make_input() {
        super.make_input()
        this.setup_popup_description()
    }

    setup_popup_description() {
        let $help = this.$wrapper.find("span.help");
        if (this.df.description) {
            var help_popup_div = `<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="` + this.df.description + `"><img src="/assets/nit_theme/images/info-icon.png"></div>`;
            $help.after(help_popup_div);
            this.$wrapper.find('.help-popup').tooltip()
            this.$wrapper.find(".help-box").hide()
        }
    }
}