class WidgetDialog {
    constructor(opts) {
        Object.assign(this, opts);
        this.editing = Boolean(this.values && Object.keys(this.values).length);
    }

    make() {
        this.make_dialog();
        this.setup_dialog_events();
        this.dialog.show();

        window.cur_dialog = this.dialog;
        this.editing && this.set_default_values();
    }

    make_dialog() {
        this.dialog = new frappe.ui.Dialog({
            title: this.get_title(),
            fields: this.get_fields(),
            primary_action: (data) => {
                data = this.process_data(data);

                if (!this.editing && !data.name) {
                    data.name = `${this.type}-${this.label}-${frappe.utils.get_random(20)}`;
                }

                this.dialog.hide();
                this.primary_action(data);
            },
            primary_action_label: this.primary_action_label || __("Add"),
        });
    }

    get_title() {
        // DO NOT REMOVE: Comment to load translation
        // __("New Chart") __("New Shortcut") __("Edit Chart") __("Edit Shortcut")

        let action = this.editing ? "Edit" : "Add";
        let label = (action = action + " " + frappe.model.unscrub(this.type));
        return __(label);
    }

    get_fields() {
        //
    }

    set_default_values() {
        return this.dialog.set_values(this.values);
    }

    process_data(data) {
        return data;
    }

    setup_dialog_events() {
        //
    }

    hide_field(fieldname) {
        this.dialog.set_df_property(fieldname, "hidden", true);
    }

    show_field(fieldname) {
        this.dialog.set_df_property(fieldname, "hidden", false);
    }

    setup_filter(doctype) {
        if (this.filter_group) {
            this.filter_group.wrapper.empty();
            delete this.filter_group;
        }

        let $loading = this.dialog.get_field("filter_area_loading").$wrapper;
        $(`<span class="text-muted">${__("Loading Filters...")}</span>`).appendTo($loading);

        this.filters = [];

        this.generate_filter_from_json && this.generate_filter_from_json();

        this.filter_group = new frappe.ui.FilterGroup({
            parent: this.dialog.get_field("filter_area").$wrapper,
            doctype: doctype,
            on_change: () => { },
        });

        frappe.model.with_doctype(doctype, () => {
            this.filter_group.add_filters_to_filter_group(this.filters);
            this.hide_field("filter_area_loading");
            this.show_field("filter_area");
        });
    }
}

// Here we have added custom field for selecting doctype view
class CardDialog extends WidgetDialog {
    constructor(opts) {
        super(opts);
    }

    get_fields() {
        let me = this;
        return [
            {
                fieldtype: "Data",
                fieldname: "label",
                label: __("Label"),
            },
            {
                fieldtype: "Data",
                fieldname: "title_color",
                label: __("Label Color"),
            },
            {
                fieldtype: "Data",
                fieldname: "card_icon",
                label: __("Card Icon")
            },
            {
                fieldtype: "HTML Editor",
                fieldname: "description",
                label: __("Description"),
                max_height: "7rem",
            },
            {
                fieldname: "links",
                fieldtype: "Table",
                label: __("Card Links"),
                editable_grid: 1,
                data: me.values ? JSON.parse(me.values.links) : [],
                get_data: () => {
                    return me.values ? JSON.parse(me.values.links) : [];
                },
                fields: [
                    {
                        fieldname: "link_type",
                        fieldtype: "Select",
                        in_list_view: 1,
                        label: __("Link Type"),
                        reqd: 1,
                        options: ["DocType", "Page", "Report"],
                    },
                    {
                        fieldname: "link_to",
                        fieldtype: "Dynamic Link",
                        in_list_view: 1,
                        label: __("Link To"),
                        reqd: 1,
                        get_options: (df) => {
                            return df.doc.link_type;
                        },
                        get_query: function (df) {
                            if (df.link_type == "DocType") {
                                return {
                                    filters: {
                                        istable: 0,
                                    },
                                };
                            }
                        },
                    },
                    {
                        fieldname: "label",
                        fieldtype: "Data",
                        in_list_view: 1,
                        label: __("Label"),
                    },
                    {
                        fieldname: "doctype_view",
                        fieldtype: "Select",
                        label: __("DocType View"),
                        options: "\nNew\nList"
                    },
                    {
                        fieldname: "icon",
                        fieldtype: "Icon",
                        label: "Icon",
                    },
                    {
                        fieldname: "column_break_7",
                        fieldtype: "Column Break",
                    },
                    {
                        fieldname: "dependencies",
                        fieldtype: "Data",
                        label: __("Dependencies"),
                    },
                    {
                        fieldname: "only_for",
                        fieldtype: "Link",
                        label: __("Only for"),
                        options: "Country",
                    },
                    {
                        default: "0",
                        fieldname: "onboard",
                        fieldtype: "Check",
                        label: __("Onboard"),
                    },
                    {
                        default: "0",
                        fieldname: "is_query_report",
                        fieldtype: "Check",
                        label: __("Is Query Report"),
                    },
                ],
            },
        ];
    }

    process_data(data) {
        let message = "";

        if (!data.links) {
            message = __("You must add atleast one link.");
        } else {
            data.links.map((item, idx) => {
                let row = idx + 1;

                if (!item.link_type) {
                    message = __("Following fields have missing values") + ": <br><br><ul>";
                    message += `<li>${__("Link Type in Row")} ${row}</li>`;
                }

                if (!item.link_to) {
                    message += `<li>${__("Link To in Row")} ${row}</li>`;
                }

                item.label = item.label ? item.label : item.link_to;
            });
        }

        if (message) {
            message += "</ul>";
            frappe.throw({
                message: __(message),
                title: __("Missing Values Required"),
                indicator: "orange",
            });
        }

        data.label = data.label ? data.label : data.chart_name;
        return data;
    }
}


export default function get_dialog_constructor(type) {
    const widget_map = {
        links: CardDialog
    };

    return widget_map[type] || WidgetDialog;
}
