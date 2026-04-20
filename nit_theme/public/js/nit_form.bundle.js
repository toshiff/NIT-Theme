import "./ui/nit_maintenance_mode.js";
import "./ui/toolbar/navbar.html";
// import "./ui/toolbar/page.html";
import "./ui/child_table/index.js";
import "./ui/attach/index.js";
import "./ui/zoom.js";
import "./ui/nit_form.js";
import "./ui/sidebar.js";
import "./ui/link_widget.js";
import "./ui/back.js";
import "./ui/link.js";
import "./ui/file_uploader.js";
import "./ui/data.js";
import "./ui/int.js";
import "./ui/float.js";
import "./ui/currency.js";
import "./ui/date.js";
import "./ui/select.js";
import "./ui/table_multiselect.js";
// import "./ui/auto_logout"
import "./ui/extend_dom.js";

function setup_indicator_mapping() {
	frappe.db.get_list("Workflow State", { fields: ["name", "style"] }).then((res) => {
		color_map = [];
		res.forEach((state) => {
			if (!state.style) {
				return frappe.utils.guess_colour(state.name);
			}
			const style = state.style;
			const colour_map = {
				Success: "green",
				Warning: "orange",
				Danger: "red",
				Primary: "var(--primary)",
				Info: "orange",
				Inverse: "black",
			};

			color_map[state.name] = colour_map[style];
		});

		frappe.indicator_color_map = color_map;
	});
}

setup_indicator_mapping();
