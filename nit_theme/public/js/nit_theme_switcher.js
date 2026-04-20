(function () {
	/**
	 * NIT Theme Switcher (Enhanced Standard Toggle Version)
	 * Version 1.0.9 - Improved Robustness
	 */

	// Initial State Sync - Run immediately
	const syncTheme = () => {
		const saved_theme = localStorage.getItem("nit_theme") || "orange";
		document.documentElement.setAttribute("data-nit-theme", saved_theme);
		return saved_theme;
	};
	syncTheme();

	frappe.provide("nit_theme");

	nit_theme.ThemeSelector = class {
		constructor() {
			this.setup();
		}

		setup() {
			// Handle Frappe's dynamic toolbar and page changes
			$(document).on("toolbar_setup page-change", () => {
				setTimeout(() => this.render(), 300);
				setTimeout(() => this.render(), 1000); // Secondary check for slow loads
			});

			// Initial render with multiple attempts
			this.render_with_retry();

			// Handle Switch Toggle (Global Delegated Listener)
			$(document).off("change.nit-theme").on("change.nit-theme", ".nit-theme-checkbox", (e) => {
				const isChecked = $(e.currentTarget).prop("checked");
				const new_theme = isChecked ? "blue" : "orange";
				this.setTheme(new_theme);
			});
		}

		render_with_retry(attempts = 0) {
			if ($(".navbar-nav").length || $(".navbar").length) {
				this.render();
			} else if (attempts < 15) {
				setTimeout(() => this.render_with_retry(attempts + 1), 500);
			}
		}

		setTheme(new_theme) {
			document.documentElement.setAttribute("data-nit-theme", new_theme);
			localStorage.setItem("nit_theme", new_theme);

			// Keep all checkboxes on the page in sync
			$(".nit-theme-checkbox").prop("checked", new_theme === "blue");

			frappe.show_alert({
				message: __("Theme switched to {0}", [new_theme.toUpperCase()]),
				indicator: new_theme === "blue" ? "blue" : "orange",
			});
		}

		render() {
			const current_theme = syncTheme();
			const isBlue = current_theme === "blue";

			// If it already exists, just sync the checkbox
			if ($(".nit-theme-switcher-wrapper").length) {
				$(".nit-theme-checkbox").prop("checked", isBlue);
				return;
			}

			const $wrapper = $(`
                <li class="nav-item nit-theme-switcher-wrapper" style="display: flex !important; align-items: center; padding: 0 5px; margin: 0;">
                    <label class="switch" style="margin: 0;" title="Switch Theme (Orange/Blue)">
                        <input type="checkbox" class="nit-theme-checkbox" ${isBlue ? "checked" : ""}>
                        <span class="slider round"></span>
                    </label>
                </li>
            `);

			// Try to find the best insertion point in standard Frappe Navbar
			const $user_dropdown = $(".navbar-nav .dropdown-navbar-user, #navbar-user, .dropdown-navbar-user");
			const $help_dropdown = $(".navbar-nav .dropdown-help, #toolbar-help");
			const $nav_right = $(".navbar-nav").last();
			
			if ($user_dropdown.length) {
				$wrapper.insertBefore($user_dropdown.first().closest('li'));
			} else if ($help_dropdown.length) {
				$wrapper.insertBefore($help_dropdown.first().closest('li'));
			} else if ($nav_right.length) {
				$nav_right.append($wrapper);
			} else if ($(".navbar").length) {
				// Fallback for custom navbars
				if (!$(".navbar .navbar-nav").length) {
					$(".navbar").append('<ul class="navbar-nav"></ul>');
				}
				$(".navbar .navbar-nav").append($wrapper);
			}
		}
	};

	// Initialize
	if (document.readyState === "complete" || document.readyState === "interactive") {
		new nit_theme.ThemeSelector();
	} else {
		$(document).ready(() => {
			new nit_theme.ThemeSelector();
		});
	}
})();
