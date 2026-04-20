frappe.ui.form.ControlLink = class CustomControlLink extends frappe.ui.form.ControlLink {
    get_filter_description() {
        return null
    }
    make() {
        super.make()
        this.setup_popup_description()
    }
    make_input() {
        var me = this;
        $(`<div class="link-field ui-front" style="position: relative;">
			<input type="text" class="input-with-feedback form-control">
            <div class="down-icon">
                <a class="" title="${__("Select")}">
                    ${frappe.utils.icon("down", "sm")}
                </a>
            </div>
            <div class="clear-icon">
                <a class="" title="${__("Clear")}">
                    ${frappe.utils.icon("close", "sm")}
                </a>
            </div>
			<span class="link-btn">
				<a class="btn-open no-decoration" title="${__("Open Link")}">
					${frappe.utils.icon("arrow-right", "xs")}
				</a>
			</span>
		</div>`).prependTo(this.input_area);
        this.$input_area = $(this.input_area);
        this.$input = this.$input_area.find("input");
        this.$link = this.$input_area.find(".link-btn");
        this.$clear_icon = this.$input_area.find(".clear-icon");
        this.$down_icon = this.$input_area.find(".down-icon");
        this.$link_open = this.$link.find(".btn-open");
        this.set_input_attributes();
        this.$down_icon.on("click", function () {
            me.$input.val("").trigger("focus");
            me.$down_icon.show()
            me.$clear_icon.hide()
        })
        this.$clear_icon.on("click", function () {
            me.$input.val("").trigger("focus");
            me.$down_icon.show()
            me.$clear_icon.hide()
        })
        this.$input.on("focus", function () {
            setTimeout(function () {
                if (me.$input.val() && me.get_options()) {
                    let doctype = me.get_options();
                    let name = me.get_input_value();
                    me.$link.toggle(true);
                    me.$link_open.attr("href", frappe.utils.get_form_link(doctype, name));
                }
                if (!me.$input.val()) {
                    me.$input.val("").trigger("input");

                    // hide link arrow to doctype if none is set
                    me.$link.toggle(false);
                }
            }, 500);
        });
        this.$input.on("blur", function () {
            // if this disappears immediately, the user's click
            // does not register, hence timeout
            setTimeout(function () {
                me.$link.toggle(false);
            }, 500);
        });
        this.$input.attr("data-target", this.df.options);
        this.input = this.$input.get(0);
        this.has_input = true;
        this.translate_values = true;
        this.setup_buttons();
        this.setup_awesomeplete();
        this.bind_change_event();
        this.$input.on("awesomplete-select", function (e) {
            me.$down_icon.hide()
            me.$clear_icon.show()
        });
        this.toggle_icons()
        // this.setup_popup_description()
    }
    toggle_icons() {
        let value = this.get_input_value();
        if (value) {
            this.$down_icon.hide()
            this.$clear_icon.show()
        } else {
            this.$down_icon.show()
            this.$clear_icon.hide()
        }
    }
    setup_awesomeplete() {
        let me = this;

        this.$input.cache = {};

        this.awesomplete = new Awesomplete(me.input, {
            tabSelect: true,
            minChars: 0,
            maxItems: 99,
            autoFirst: true,
            list: [],
            replace: function (item) {
                // Override Awesomeplete replace function as it is used to set the input value
                // https://github.com/LeaVerou/awesomplete/issues/17104#issuecomment-359185403
                this.input.value = me.get_translated(item.label || item.value);
            },
            data: function (item) {
                return {
                    label: me.get_translated(item.label || item.value),
                    value: item.value,
                };
            },
            filter: function () {
                return true;
            },
            item: function (item) {
                let d = this.get_item(item.value);
                if (!d.label) {
                    d.label = d.value;
                }

                let _label = me.get_translated(d.label);
                let html = d.html || "<strong>" + _label + "</strong>";
                if (
                    d.description &&
                    // for title links, we want to inlude the value in the description
                    // because it will not visible otherwise
                    (me.is_title_link() || d.value !== d.description)
                ) {
                    html += '<br><span class="small">' + __(d.description) + "</span>";
                }
                return $(`<div role="option">`)
                    .on("click", (event) => {
                        me.awesomplete.select(event.currentTarget, event.currentTarget);
                    })
                    .data("item.autocomplete", d)
                    .prop("aria-selected", "false")
                    .html(`<p title="${frappe.utils.escape_html(_label)}">${html}</p>`)
                    .get(0);
            },
            sort: function () {
                return 0;
            },
        });

        this.custom_awesomplete_filter && this.custom_awesomplete_filter(this.awesomplete);

        this.$input.on(
            "input",
            frappe.utils.debounce(function (e) {
                var doctype = me.get_options();
                if (!doctype) return;
                if (!me.$input.cache[doctype]) {
                    me.$input.cache[doctype] = {};
                }

                var term = e.target.value;

                if (me.$input.cache[doctype][term] != null) {
                    // immediately show from cache
                    me.awesomplete.list = me.$input.cache[doctype][term];
                }
                var args = {
                    txt: term,
                    doctype: doctype,
                    ignore_user_permissions: me.df.ignore_user_permissions,
                    reference_doctype: me.get_reference_doctype() || "",
                    page_length: cint(frappe.boot.sysdefaults?.link_field_results_limit) || 10,
                };

                me.set_custom_query(args);

                frappe.call({
                    type: "POST",
                    method: "frappe.desk.search.search_link",
                    no_spinner: true,
                    args: args,
                    callback: function (r) {
                        if (!window.Cypress && !me.$input.is(":focus")) {
                            return;
                        }
                        r.message = me.merge_duplicates(r.message);

                        // show filter description in awesomplete
                        let filter_string = me.df.filter_description
                            ? me.df.filter_description
                            : args.filters
                                ? me.get_filter_description(args.filters)
                                : null;
                        if (filter_string) {
                            r.message.push({
                                html: `<span class="text-muted" style="line-height: 1.5">${filter_string}</span>`,
                                value: "",
                                action: () => { },
                            });
                        }

                        if (!me.df.only_select) {
                            if (frappe.model.can_create(doctype)) {
                                // new item
                                r.message.push({
                                    html:
                                        "<span class='link-option'>" +
                                        "<i class='fa fa-plus' style='margin-right: 5px;'></i> " +
                                        __("Create a new {0}", [__(me.get_options())]) +
                                        "</span>",
                                    label: __("Create a new {0}", [__(me.get_options())]),
                                    value: "create_new__link_option",
                                    action: me.new_doc,
                                });
                            }

                            //custom link actions
                            let custom__link_options =
                                frappe.ui.form.ControlLink.link_options &&
                                frappe.ui.form.ControlLink.link_options(me);

                            if (custom__link_options) {
                                r.message = r.message.concat(custom__link_options);
                            }

                            // // advanced search
                            // if (locals && locals["DocType"]) {
                            // 	// not applicable in web forms
                            // 	r.message.push({
                            // 		html:
                            // 			"<span class='link-option'>" +
                            // 			"<i class='fa fa-search' style='margin-right: 5px;'></i> " +
                            // 			__("Advanced Search") +
                            // 			"</span>",
                            // 		label: __("Advanced Search"),
                            // 		value: "advanced_search__link_option",
                            // 		action: me.open_advanced_search,
                            // 	});
                            // }
                        }
                        me.$input.cache[doctype][term] = r.message;
                        me.awesomplete.list = me.$input.cache[doctype][term];
                        me.toggle_href(doctype);
                    },
                });
            }, 500)
        );

        this.$input.on("blur", function () {
            if (me.selected) {
                me.selected = false;
                return;
            }
            let value = me.get_input_value();
            let label = me.get_label_value();
            let last_value = me.last_value || "";
            let last_label = me.label || "";

            if (value !== last_value) {
                me.parse_validate_and_set_in_model(value, null, label);
            }
        });

        this.$input.on("awesomplete-open", () => {
            this.autocomplete_open = true;

            if (!me.get_label_value()) {
                // hide link arrow to doctype if none is set
                me.$link.toggle(false);
            }
        });

        this.$input.on("awesomplete-close", (e) => {
            this.autocomplete_open = false;

            if (!me.get_label_value()) {
                // hide link arrow to doctype if none is set
                me.$link.toggle(false);
            }
        });

        this.$input.on("awesomplete-select", function (e) {
            var o = e.originalEvent;
            var item = me.awesomplete.get_item(o.text.value);

            me.autocomplete_open = false;

            // prevent selection on tab
            let TABKEY = 9;
            if (e.keyCode === TABKEY) {
                e.preventDefault();
                me.awesomplete.close();
                return false;
            }

            if (item.action) {
                item.value = "";
                item.label = "";
                item.action.apply(me);
            }

            // if remember_last_selected is checked in the doctype against the field,
            // then add this value
            // to defaults so you do not need to set it again
            // unless it is changed.
            if (me.df.remember_last_selected_value) {
                frappe.boot.user.last_selected_values[me.df.options] = item.value;
            }

            me.parse_validate_and_set_in_model(item.value, null, item.label);
        });

        this.$input.on("awesomplete-selectcomplete", function (e) {
            let o = e.originalEvent;
            if (o.text.value.indexOf("__link_option") !== -1) {
                me.$input.val("");
            }
        });
    }
    // returns "Read", "Write" or "None"
    // as strings based on permissions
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