import get_dialog_constructor from './widget_dialog'

let LinksWidget = frappe.widget.widget_factory['links'];

// frappe.call({
//     method: "nit_theme.api.get_lok_adalat_message",
//     callback: function (response) {
//         const message = response.message?.message_for_restricted_field || __("This feature is locked due to Lok Adalat please try again later");
//         frappe.message_for_restricted_field = message;
//     },
// });

// frappe.lok_adalat_msgprint = function (message) {

//     frappe.msgprint({
//         title: __("Restricted Access"),
//         message: __(frappe.message_for_restricted_field),
//         indicator: "red",
//     });

// }

export default class CustomLinksWidget extends LinksWidget {
    constructor(opts) {
        super(opts); // Call the parent class's constructor
    }

    get_config() {
        return {
            name: this.name,
            links: JSON.stringify(this.links),
            link_count: this.links.length,
            label: this.label,
            hidden: this.hidden,
            description: this.description,
            title_color: this.title_color,
            card_icon: this.card_icon,
        };
    }

    set_body() {
        if (!this.options) {
            this.options = {};
            this.options.links = this.links;
        }
        this.widget.addClass("links-widget-box");

        if (this.description) {
            const description = $(`
				<button class="btn-reset card-description-btn ml-2">
					${frappe.utils.icon("help", "sm")}
				</button>
			`).appendTo(this.widget.find(".widget-title"));

            description.popover({
                trigger: "hover",
                placement: "top",
                content: () => `<div class="card-description small">${__(this.description)}</div>`,
                html: true,
            });
        }

        const is_link_disabled = (item) => {
            return item.dependencies && item.incomplete_dependencies;
        };
        const disabled_dependent = (item) => {
            return is_link_disabled(item) ? "disabled-link" : "";
        };

        const get_indicator_color = (item) => {
            if (item.open_count) {
                return "red";
            }
            if (item.onboard) {
                return item.count ? "blue" : "yellow";
            }
            return "gray";
        };

        const get_link_for_item = (item) => {
            if (is_link_disabled(item)) {
                return `<span class="link-content ellipsis disabled-link">${item.link_title}</span>
					<div class="module-link-popover popover fade top in" role="tooltip" style="display: none;">
						<div class="arrow"></div>
						<h3 class="popover-title" style="display: none;"></h3>
						<div class="popover-content" style="padding: 12px;">
							<div class="small text-muted">${__("You need to create these first: ")}</div>
							<div class="small">${item.incomplete_dependencies.join(", ")}</div>
						</div>
					</div>`;
            }

            if (item.youtube_id)
                return `
					<span class="link-content help-video-link ellipsis" data-youtubeid="${item.youtube_id}">
						${item.link_title}
					</span>
				`;

            return `
				<span class="link-content ellipsis">
					<span class="link-text">${item.link_title}</span>
					${frappe.utils.icon("es-line-arrow-up-right", "xs", "", "", "ml-2")}
				</span>
			`;
        };

        this.link_list = this.links.map((item) => {
            const opts = {
                name: item.link_to,
                type: item.link_type,
                doctype: item.doctype,
                is_query_report: item.is_query_report,
                report_ref_doctype: item.report_ref_doctype,
                doc_view: item.doctype_view
            };

            if (item.link_type.toLowerCase() == "report" && !item.is_query_report) {
                opts.doctype = item.dependencies;
            }

            const route = frappe.utils.generate_route(opts);
            item.link_title = item.label ? item.label : item.name;

            // if (item.restrict_on_lok_adalat == 1) {
            //     const $link = $(`
            //         <a href="#" class="link-item ellipsis disabled
            //         ${item.onboard ? "onboard-spotlight" : ""} ${disabled_dependent(item)}"
            //         type="${item.type}" title="${item.link_title}"
            //         >
            //         ${get_link_for_item(item)}
            //         </a>
            //         `);

            // } else {
            const $link = $(`
                    <a href="${item.restrict_on_lok_adalat == 1 ? "javascript:void(0);" : route}" class="link-item ellipsis ${item.restrict_on_lok_adalat == 1 ? "disabled" : ""}
                    ${item.onboard ? "onboard-spotlight" : ""} ${disabled_dependent(item)}"
                    type="${item.type}" title="${item.link_title}"
                    >
                    ${get_link_for_item(item)}
                    </a>
                    `);

            if (item.restrict_on_lok_adalat == 1) {
                $link.on("click", () => {
                    frappe.lok_adalat_msgprint()
                });
            }
            // }

            if (item.description) {
                $link.find(".link-text").popover({
                    trigger: "hover",
                    placement: "top",
                    title: item.link_title,
                    content: () =>
                        `<div class="link-description small">${__(item.description)}</div>`,
                    html: true,
                    delay: { show: 600, hide: 100 },
                });
            }

            return $link;
        });
        if (this.in_customize_mode) {
            this.body.empty();
        }
        this.link_list.forEach((link) => link.appendTo(this.body));

        $(this.title_field[0]).find("span").css("color", this.title_color)
        if (this.card_icon) {
            $(`
                <img src="/assets/nit_theme/images/workspace_icons/${__(this.card_icon)}.svg" />
            `).appendTo(this.action_area);
        }
    }

    edit() {
        const dialog_class = get_dialog_constructor(this.widget_type);

        this.edit_dialog = new dialog_class({
            for_workspace: this.options?.for_workspace,
            label: this.label,
            type: this.widget_type,
            values: this.get_config(),
            primary_action: (data) => {
                Object.assign(this, data);
                data.name = this.name;
                this.new = true;
                this.refresh();
                this.options.on_edit && this.options.on_edit(data);
            },
            primary_action_label: __("Save"),
        });

        this.edit_dialog.make();
    }

}

frappe.widget.widget_factory['links'] = CustomLinksWidget
