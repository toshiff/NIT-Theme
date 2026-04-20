frappe.ui.form.ControlDate = class CustomControlDate extends frappe.ui.form.ControlDate {
    // returns "Read", "Write" or "None"
    // as strings based on permissions
    make_input() {
        super.make_input();
        this.make_picker();
        $(`<div class="date-icon">
            <i class="fa fa-calendar"></i>
		</div>`).prependTo(this.input_area);
        var me = this;
        this.$input_area = $(this.input_area);
        this.$date_icon = this.$input_area.find(".date-icon");
        this.$date_icon.on("click", () => {
            me.$input.val("").trigger("focus");
        });
        this.setup_popup_description();
    }
    make_picker() {
        super.make_picker()
        // Attach event listeners for reapplying the position when content changes
        if (this.datepicker) {
            this.datepicker.opts.onChangeMonth = () => this.update_datepicker_position("onChangeMonth");
            this.datepicker.opts.onChangeYear = () => this.update_datepicker_position("onChangeYear");
            this.datepicker.opts.onChangeDecade = () => this.update_datepicker_position("onChangeDecade");
            this.datepicker.opts.onChangeView = () => this.update_datepicker_position("onChangeView");
        }
    }
    get_status(explain) {

        if (this.df.get_status) {
            return this.df.get_status(this);
        }

        if (
            (!this.doctype && !this.docname) ||
            this.df.parenttype === "Web Form" ||
            this.df.is_web_form
        ) {
            let status = "Write";

            // like in case of a dialog box
            if (cint(this.df.hidden)) {
                if (explain) console.log("By Hidden: None");
                return "None";
            } else if (cint(this.df.hidden_due_to_dependency)) {
                if (explain) console.log("By Hidden Dependency: None");
                return "None";
            } else if (
                cint(this.df.read_only || this.df.is_virtual || this.df.fieldtype === "Read Only")
            ) {
                if (explain) console.log("By Read Only: Read");
                status = "Read";
            } else if (
                (this.grid && this.grid.display_status == "Read") ||
                (this.layout && this.layout.grid && this.layout.grid.display_status == "Read")
            ) {
                // parent grid is read
                if (explain) console.log("By Parent Grid Read-only: Read");
                status = "Read";
            }

            let value = this.value || this.get_model_value();
            value = this.get_parsed_value(value);

            if (
                status === "Read" &&
                is_null(value) &&
                !["HTML", "Image", "Button"].includes(this.df.fieldtype)
            )
                status = "Read";

            return status;
        }

        var status = frappe.perm.get_field_display_status(
            this.df,
            frappe.model.get_doc(this.doctype, this.docname),
            this.perm || (this.frm && this.frm.perm),
            explain
        );

        // Match parent grid controls read only status
        if (
            status === "Write" &&
            (this.grid || (this.layout && this.layout.grid && !cint(this.df.allow_on_submit)))
        ) {
            var grid = this.grid || this.layout.grid;
            if (grid.display_status == "Read") {
                status = "Read";
                if (explain) console.log("By Parent Grid Read-only: Read");
            }
        }

        let value = frappe.model.get_value(this.doctype, this.docname, this.df.fieldname);

        if (["Date", "Datetime"].includes(this.df.fieldtype) && value) {
            value = frappe.datetime.str_to_user(value);
        }

        value = this.get_parsed_value(value);

        // hide if no value
        // if (
        //     this.doctype &&
        //     status === "Read" &&
        //     !this.only_input &&
        //     is_null(value) &&
        //     !["HTML", "Image", "Button", "Geolocation"].includes(this.df.fieldtype)
        // ) {
        //     if (explain) console.log("By Hide Read-only, null fields: None");
        //     status = "None";
        // }

        return status;
    }

    _getDimensions($el) {
        const offset = $el.offset();
        const zoomLevel = parseFloat(getComputedStyle(document.body).zoom) || 1; // Get zoom level

        return {
            width: $el.outerWidth() / zoomLevel,
            height: $el.outerHeight() / zoomLevel,
            left: offset.left / zoomLevel,
            top: offset.top / zoomLevel
        };
    }
    // Updates the datepicker's position dynamically
    update_datepicker_position(type_of_change) {
        if (!this.frm) return;
        if (!this.datepicker || !this.datepicker.$datepicker) return;

        setTimeout(() => {
            this.set_position();
        }, 0);
    }
    set_position() {
        const position = 'bottom left';

        const dims = this._getDimensions(this.$input);
        const selfDims = this._getDimensions(this.datepicker.$datepicker);
        const pos = position.split(' ');
        let top, left;
        const offset = 20;
        const main = pos[0];
        const secondary = pos[1];

        switch (main) {
            case 'top':
                top = dims.top - selfDims.height - offset;
                break;
            case 'right':
                left = dims.left + dims.width + offset;
                break;
            case 'bottom':
                top = dims.top + dims.height + offset;
                break;
            case 'left':
                left = dims.left - selfDims.width - offset;
                break;
        }

        switch (secondary) {
            case 'top':
                top = dims.top;
                break;
            case 'right':
                left = dims.left + dims.width - selfDims.width;
                break;
            case 'bottom':
                top = dims.top + dims.height - selfDims.height;
                break;
            case 'left':
                left = dims.left;
                break;
            case 'center':
                if (/left|right/.test(main)) {
                    top = dims.top + dims.height / 2 - selfDims.height / 2;
                } else {
                    left = dims.left + dims.width / 2 - selfDims.width / 2;
                }
        }

        // Apply adjusted position to the datepicker
        this.datepicker.$datepicker.css({
            left: left || 0,
            top: top || 0
        });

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