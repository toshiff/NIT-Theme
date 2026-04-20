(() => {
  // ../nit_theme/nit_theme/public/js/ui/enp_maintenance_mode.js
  frappe.call({
    method: "nit_theme.api.get_nit_maintenance_mode",
    callback: function(response) {
      if (response.message) {
        settings = response.message;
        if (settings.enable_maintenance_mode == 1) {
          window.location.href = "/maintenance";
        }
      }
    }
  });

  // frappe-html:/home/tausiff/nit-bench/apps/nit_theme/nit_theme/public/js/ui/toolbar/navbar.html
  frappe.templates["navbar"] = `<div class="sticky-top">
	<header class="navbar navbar-expand" role="navigation">
		<div class="container">
			<div class="logo-container">
				<a class="navbar-brand navbar-home" href="/app">
					<img class="app-logo" src="/assets/nit_theme/images/NIT/nit_logo.png" alt="{{ __(" App Logo") }}">
				</a>
				
			</div>
			<div id="navBackButton">
				<a href="javascript:history.back()" class="back-button btn d-flex align-center">
					<svg class="icon  icon-xs" aria-hidden="true">
						<use class="" href="#icon-arrow-right"></use>
					</svg>
					<span>Back</span>
				</a>
				
			</div>
			<!-- <div class="navbar-text-animated ">NIT</div> -->
			<!-- <ul class="nav navbar-nav d-none d-sm-flex" id="navbar-breadcrumbs"></ul> -->
			<div class="collapse navbar-collapse justify-content-end">
				<form class="form-inline fill-width justify-content-end" role="search" onsubmit="return false;">
					{% if (frappe.boot.read_only) { %}
					<span class="indicator-pill yellow no-indicator-dot" title="{%= __(" Your site is undergoing
						maintenance or being updated.") %}">
						{%= __("Read Only Mode") %}
					</span>
					{% } %}
					{% if (frappe.boot.user.impersonated_by) { %}
					<span class="indicator-pill red no-indicator-dot" title="{%= __(" You are impersonating as another
						user.") %}">
						{%= __("Impersonating {0}", [frappe.boot.user.name]) %}
					</span>
					{% } %}
					<div class="input-group search-bar text-muted hidden">
						<input id="navbar-search" type="text" class="form-control"
							placeholder="{%= __('Search File') %}" aria-haspopup="true">
						<span class="search-icon">
							<svg class="icon icon-sm">
								<use href="#icon-search"></use>
							</svg>
						</span>
					</div>

				</form>

				<ul class="navbar-nav">
					<li class="nav-item d-sm-block">
						<button id="zoom-in" class="btn-reset nav-link zoom-icon text-muted">
							<span>
								<svg width="16" height="16" viewBox="0 0 18 17" fill="none"
									xmlns="http://www.w3.org/2000/svg">
									<path
										d="M14.2051 12.2324L18 15.8165L16.7469 17L12.952 13.4159C11.5875 14.4469 9.85699 15.0637 7.97491 15.0637C3.57276 15.0637 0 11.6895 0 7.53186C0 3.37427 3.57276 0 7.97491 0C12.3771 0 15.9498 3.37427 15.9498 7.53186C15.9498 9.30938 15.2968 10.9437 14.2051 12.2324ZM12.4273 11.6115C13.5108 10.5568 14.1776 9.11824 14.1776 7.53186C14.1776 4.29525 11.4019 1.67375 7.97491 1.67375C4.54792 1.67375 1.7722 4.29525 1.7722 7.53186C1.7722 10.7685 4.54792 13.39 7.97491 13.39C9.65461 13.39 11.1778 12.7602 12.2945 11.7369L12.4273 11.6115ZM7.08881 6.69499V4.18437H8.86102V6.69499H11.5193V8.36874H8.86102V10.8794H7.08881V8.36874H4.43051V6.69499H7.08881Z"
										fill="#383838" />
								</svg>
							</span>
						</button>
					</li>
					<li class="nav-item d-sm-block">
						<button id="zoom-out" class="btn-reset nav-link zoom-icon text-muted">
							<span>
								<svg width="18" height="16" viewBox="0 0 18 17" fill="none"
									xmlns="http://www.w3.org/2000/svg">
									<path
										d="M13.2747 11.4626L16.6652 14.6746L15.5456 15.7353L12.1551 12.5233C10.936 13.4473 9.39 14 7.7085 14C3.7755 14 0.583496 10.976 0.583496 7.25C0.583496 3.524 3.7755 0.5 7.7085 0.5C11.6415 0.5 14.8335 3.524 14.8335 7.25C14.8335 8.843 14.25 10.3077 13.2747 11.4626ZM11.6864 10.9061C12.6544 9.96095 13.2502 8.6717 13.2502 7.25C13.2502 4.34938 10.7703 2 7.7085 2C4.64673 2 2.16683 4.34938 2.16683 7.25C2.16683 10.1506 4.64673 12.5 7.7085 12.5C9.20918 12.5 10.5701 11.9356 11.5677 11.0185L11.6864 10.9061ZM4.54183 6.5H10.8752V8H4.54183V6.5Z"
										fill="#383838" />
								</svg>
							</span>
						</button>
					</li>
					{% if (frappe.session.user == "Administrator") { %}
					<li class="vertical-bar d-none d-sm-block"></li>
					<li class="nav-item dropdown dropdown-notifications dropdown-mobile hidden">
						<button class="btn-reset nav-link notifications-icon text-muted" data-toggle="dropdown"
							aria-haspopup="true" aria-expanded="false">
							<span class="notifications-seen">
								<span class="sr-only">{{ __("No new notifications") }}</span>
								<svg class="es-icon icon-sm">
									<use href="#es-line-notifications"></use>
								</svg>
							</span>
							<span class="notifications-unseen">
								<span class="sr-only">{{ __("You have unseen notifications") }}</span>
								<svg class="es-icon icon-sm">
									<use href="#es-line-notifications-unseen"></use>
								</svg>
							</span>
						</button>
						<div class="dropdown-menu notifications-list dropdown-menu-right" role="menu">
							<div class="notification-list-header">
								<div class="header-items"></div>
								<div class="header-actions"></div>
							</div>
							<div class="notification-list-body">
								<div class="panel-notifications"></div>
								<div class="panel-events"></div>
								<div class="panel-changelog-feed"></div>
							</div>
						</div>
					</li>
					{% } %}
					<li class="nav-item dropdown dropdown-message dropdown-mobile hidden">
						<button class="btn-reset nav-link notifications-icon text-muted" data-toggle="dropdown"
							aria-haspopup="true" aria-expanded="true">
							<span>
								<svg class="es-icon icon-sm">
									<use href="#es-line-chat-alt"></use>
								</svg>
							</span>
						</button>
					</li>
					<li class="vertical-bar d-none d-sm-block"></li>
					<li class="nav-item dropdown dropdown-help dropdown-mobile d-none d-lg-block">
						<button class="btn-reset nav-link" data-toggle="dropdown" aria-controls="toolbar-help"
							aria-label="{{ __(" Help Dropdown") }}">
							<span>
								{{ __("Help") }}
								<svg class="es-icon icon-xs">
									<use href="#es-line-down"></use>
								</svg>
							</span>
						</button>
						<div class="dropdown-menu dropdown-menu-right" id="toolbar-help" role="menu">
							<div id="help-links"></div>
							<div class="dropdown-divider documentation-links"></div>
							{% for item in navbar_settings.help_dropdown %}
							{% if (!item.hidden) { %}
							{% if (item.route) { %}
							<a class="dropdown-item" href="{{ item.route }}">
								{%= __(item.item_label) %}
							</a>
							{% } else if (item.action) { %}
							<button class="btn-reset dropdown-item" onclick="return {{ item.action }}">
								{%= __(item.item_label) %}
							</button>
							{% } else { %}
							<div class="dropdown-divider"></div>
							{% } %}
							{% } %}
							{% endfor %}
						</div>
					</li>
					{% if (frappe.session.user == "Administrator") { %}
					<li class="nav-item dropdown dropdown-navbar-user dropdown-mobile">
						<button class="btn-reset nav-link" data-toggle="dropdown" aria-label="{{ __(" User Menu") }}">
							{{ avatar }}
						</button>
						<div class="dropdown-menu dropdown-menu-right" id="toolbar-user" role="menu">
							{% for item in navbar_settings.settings_dropdown %}
							{% if (!item.hidden) { %}
							{% if (item.route) { %}
							<a class="dropdown-item" href="{{ item.route }}">
								{%= __(item.item_label) %}
							</a>
							{% } else if (item.action) { %}
							<button class="btn-reset dropdown-item" onclick="return {{ item.action }}">
								{%= __(item.item_label) %}
							</button>
							{% } else { %}
							<div class="dropdown-divider"></div>
							{% } %}
							{% } %}
							{% endfor %}
						</div>
					</li>
					{% } else { %}
					{% if (frappe.user.image(frappe.session.user)) { %}
					<li class="nav-item dropdown dropdown-navbar-user dropdown-mobile">
						<div>
							<img src="{{frappe.user.image(frappe.session.user)}}" height="30px" width="30px" alt=""
								srcset="" style="border-radius:50%;">
						</div>
					</li>
					{% } else { %}
					<li class="nav-item dropdown dropdown-navbar-user dropdown-mobile d-flex">
						<div>{{avatar}}</div>

						<button class="btn-reset nav-link ml-2">
							<span>
								<a href="/app/user-profile"> {{frappe.session.user_fullname}}</a>
							</span>
						</button>
					</li>

					{% } %}

					<!-- <li class="nav-item dropdown dropdown-navbar-user dropdown-mobile">

					</li> -->
					<li class="vertical-bar d-none d-sm-block"></li>
					<li class="nav-item dropdown dropdown-navbar-user dropdown-mobile">
						<button class="btn-reset dropdown-item" onclick="return frappe.app.logout()">
							<img src="/assets/nit_theme/images/Vector.svg" alt="" srcset="">
						</button>
					</li>

					{% } %}
				</ul>
			</div>
		</div>
	</header>

	{% if !localStorage.getItem("dismissed_announcement_widget") && strip_html(navbar_settings.announcement_widget) !=
	'' %}
	<div class="announcement-widget form-message p-2 m-0"
		style="position: relative; z-index: -1; border-radius: 0; background-color: var(--bg-blue);">
		<div class="container flex justify-between align-center mx-auto">
			{{ navbar_settings.announcement_widget }}
			<div class="close-message p-0 mr-2" style="position: relative;">
				{{ frappe.utils.icon("close") }}
			</div>
		</div>
	</div>
	{% endif %}

</div>
<div class="breadcrumbs-container">
	<ul class="nav navbar-nav" id="home-breadcrumbs">
		<li><a href="/app/">Home</a></li>
	</ul>
	<ul class="nav navbar-nav d-none d-sm-flex" id="navbar-breadcrumbs"></ul>
</div>`;

  // ../nit_theme/nit_theme/public/js/ui/attach/index.js
  frappe.ui.form.ControlAttach = class ControlAttach extends frappe.ui.form.ControlData {
    make_input() {
      let me = this;
      this.$input = $('<button class="btn btn-default btn-sm btn-attach">').html(__("Attach")).prependTo(me.input_area).on({
        click: function() {
          me.on_attach_click();
        },
        attach_doc_image: function() {
          me.on_attach_doc_image();
        }
      });
      $(`<div class="clip-icon">
				<i class="fa fa-paperclip"></i>
			</div>`).prependTo(this.input_area).on({
        click: function() {
          me.on_attach_click();
        }
      });
      this.$value = $(
        `<div class="attached-file flex justify-between align-center">
				<div class="ellipsis">
					<i class="fa fa-paperclip"></i>
					<a class="attached-file-link" target="_blank"></a>
				</div>
				<div class="attach-div">
					<a class="btn btn-xs btn-default" data-action="reload_attachment">${__("Reload File")}</a>
					<a class="btn btn-xs btn-default" data-action="clear_attachment">${__("Clear")}</a>
				</div>
			</div>`
      ).prependTo(me.input_area).toggle(false);
      this.input = this.$input.get(0);
      this.set_input_attributes();
      this.has_input = true;
      frappe.utils.bind_actions_with_object(this.$value, this);
      this.toggle_reload_button();
      this.setup_popup_description();
    }
    clear_attachment() {
      let me = this;
      if (this.frm) {
        me.parse_validate_and_set_in_model(null);
        me.refresh();
        me.frm.attachments.remove_attachment_by_filename(me.value, async () => {
          await me.parse_validate_and_set_in_model(null);
          me.refresh();
          if (me.frm.doc.docstatus === 1) {
            me.frm.save("Update");
          }
          this.toggle_paperclip_icon(true);
        });
      } else {
        this.dataurl = null;
        this.fileobj = null;
        this.set_input(null);
        this.parse_validate_and_set_in_model(null);
        this.refresh();
        this.toggle_paperclip_icon(true);
      }
    }
    reload_attachment() {
      if (this.file_uploader) {
        this.set_upload_options();
        this.file_uploader = new frappe.ui.FileUploader(this.upload_options);
      }
    }
    on_attach_click() {
      this.set_upload_options();
      this.file_uploader = new frappe.ui.FileUploader(this.upload_options);
    }
    on_attach_doc_image() {
      this.set_upload_options();
      this.upload_options.restrictions.allowed_file_types = ["image/*"];
      this.file_uploader = new frappe.ui.FileUploader(this.upload_options);
    }
    set_upload_options() {
      let options = {
        allow_multiple: false,
        on_success: (file) => {
          this.on_upload_complete(file);
          this.toggle_reload_button();
        },
        restrictions: {}
      };
      if (this.frm) {
        options.doctype = this.frm.doctype;
        options.docname = this.frm.docname;
        options.fieldname = this.df.fieldname;
        options.make_attachments_public = this.frm.meta.make_attachments_public;
      }
      if (this.df.options) {
        Object.assign(options, this.df.options);
      }
      this.upload_options = options;
    }
    set_input(value, dataurl) {
      this.last_value = this.value;
      this.value = value;
      if (this.value) {
        this.$input.toggle(false);
        let file_url_parts = this.value.match(/^([^:]+),(.+):(.+)$/);
        let filename;
        if (file_url_parts) {
          filename = file_url_parts[1];
          dataurl = file_url_parts[2] + ":" + file_url_parts[3];
        }
        this.$value.toggle(true).find(".attached-file-link").html(filename || this.value).attr("href", dataurl || this.value);
        this.toggle_paperclip_icon(false);
      } else {
        this.$input.toggle(true);
        this.$value.toggle(false);
        this.toggle_paperclip_icon(true);
      }
    }
    get_value() {
      return this.value || null;
    }
    async on_upload_complete(attachment) {
      if (this.frm) {
        await this.parse_validate_and_set_in_model(attachment.file_url);
        this.frm.attachments.update_attachment(attachment);
      }
      this.set_value(attachment.file_url);
      this.toggle_paperclip_icon(false);
    }
    toggle_reload_button() {
      this.$value.find('[data-action="reload_attachment"]').toggle(this.file_uploader && this.file_uploader.uploader.files.length > 0);
    }
    toggle_paperclip_icon(show = true) {
      $(this.input_area).find(".clip-icon").toggle(show);
    }
    setup_popup_description() {
      let $help = this.$wrapper.find("span.help");
      if (this.df.description) {
        var help_popup_div = `<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="` + this.df.description + `"><img src="/assets/enp_theme/images/info-icon.png"></div>`;
        $help.after(help_popup_div);
        this.$wrapper.find(".help-popup").tooltip();
        this.$wrapper.find(".help-box").hide();
      }
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/zoom.js
  $(document).ready(function() {
    var zoomLevel = parseFloat(localStorage.getItem("zoomLevel")) || 1;
    function applyZoom() {
      $("body").css("zoom", zoomLevel);
    }
    applyZoom();
    $("#zoom-in").click(function() {
      if (zoomLevel < 1.3) {
        zoomLevel += 0.1;
        zoomLevel = Math.min(zoomLevel, 1.3);
        localStorage.setItem("zoomLevel", zoomLevel);
        applyZoom();
      }
    });
    $("#zoom-out").click(function() {
      if (zoomLevel > 0.8) {
        zoomLevel -= 0.1;
        zoomLevel = Math.max(zoomLevel, 0.8);
        localStorage.setItem("zoomLevel", zoomLevel);
        applyZoom();
      }
    });
  });

  // ../nit_theme/nit_theme/public/js/ui/enp_form.js
  frappe.ui.form.Form = class CustomENPForm extends frappe.ui.form.Form {
    trigger_onload() {
      super.trigger_onload();
      this.setup_bottom_actions();
    }
    onload_post_render() {
      super.onload_post_render();
      if (this.is_new()) {
        this.page.clear_indicator();
      }
      this.updatePlaceholders();
    }
    setup_bottom_actions() {
      $(".bottom-action-card").remove();
      let bottom_actions = $("<div>", { class: "flex col page-actions justify-content-end bottom-action-card standard-actions" });
      if (this.layout.tabs.length && this.doc.__islocal == 1) {
        let me = this;
        this.nextButton = $("<button/>", {
          text: "Save & Next",
          class: "btn btn-primary primary-action mr-4",
          click: function() {
            me.save_and_next();
          }
        });
        bottom_actions.append(this.nextButton);
        this.page.btn_primary.hide();
      }
      bottom_actions.append(this.page.custom_actions);
      bottom_actions.append(this.page.btn_primary);
      bottom_actions.append(this.page.btn_secondary);
      this.layout.wrapper.find(".form-page").append(bottom_actions);
    }
    save_and_next() {
      let next_tab = $(this.active_tab_map[this.docname].tab_link[0]).next(".nav-item.show");
      if (this.validate_current_tab_fields()) {
        if (next_tab.length && next_tab[0].children.length) {
          $(next_tab[0].children[0]).click();
        } else {
          this.save();
        }
      }
    }
    toggle_next_button(tab) {
      let current_tab = this.get_active_tab().label;
      let visible_tabs = this.layout.tabs.filter((tab_item) => !tab_item.hidden);
      if (visible_tabs.length > 0 && visible_tabs[visible_tabs.length - 1].label == current_tab) {
        this.page.btn_primary.show();
        this.nextButton && this.nextButton.hide();
      } else {
        this.page.btn_primary.hide();
        this.nextButton && this.nextButton.show();
      }
    }
    set_active_tab(tab) {
      super.set_active_tab(tab);
      this.toggle_next_button(tab);
    }
    validate_current_tab_fields() {
      let current_tab_label = $(this.layout.tab_link_container.find(".nav-link.active")).text().trim();
      var allFieldsValid = true;
      let missingFields = [];
      $.each(this.fields_dict, function(fieldname, field) {
        if (field.tab && field.tab.label == current_tab_label) {
          if (field.df.reqd && field.df.hidden == 0 && !this.doc[fieldname]) {
            allFieldsValid = false;
            missingFields.push(field.df.label);
          }
          if ((field.df.fieldtype == "Table" || field.df.fieldtype == "Table MultiSelect") && field.df.reqd && field.df.hidden == 0) {
            let child_table_data = this.doc[fieldname] || [];
            if (child_table_data.length === 0) {
              allFieldsValid = false;
              missingFields.push(field.df.label);
            } else {
              child_table_data.forEach((row, idx) => {
                frappe.meta.get_docfields(field.df.options).forEach((df) => {
                  if (df.reqd && !row[df.fieldname]) {
                    allFieldsValid = false;
                    missingFields.push(`${field.df.label} (Row ${idx + 1}): ${df.label}`);
                  }
                });
              });
            }
          }
        }
      });
      if (allFieldsValid) {
        return true;
      } else {
        frappe.msgprint({
          title: __("Validation Error"),
          indicator: "red",
          message: `Please fill all mandatory fields before proceeding: ${missingFields.join(", ")}`
        });
        return false;
      }
    }
    updatePlaceholders() {
      document.querySelectorAll(".input-with-feedback").forEach((input) => {
        const fieldType = input.getAttribute("data-fieldtype");
        const parentDiv = input.closest(".frappe-control");
        const label = parentDiv.querySelector("label.control-label");
        const labelText = label ? label.textContent.trim() : "Field";
        if (fieldType === "Link") {
          input.setAttribute("placeholder", "Select " + labelText);
        } else if (["Data", "Phone", "Float", "Integer", "Small Text", "Currency"].includes(fieldType)) {
          input.setAttribute("placeholder", "Enter " + labelText);
        } else if (fieldType === "Date") {
          input.setAttribute("placeholder", "Select Date");
        } else if (fieldType === "Table MultiSelect" || fieldType === "Autocomplete") {
          input.setAttribute("placeholder", "Select " + labelText);
        }
      });
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/sidebar.js
  frappe.enp_sidebar = $("<div class='enp-sidebar' data-page='Workspace' data-page-route='Workspaces'>").appendTo(
    "body"
  );
  frappe.views.Workspace = class Custom_Workspace extends frappe.views.Workspace {
    sidebar_item_container(item) {
      return $(`
              <div
                  class="sidebar-item-container ${item.is_editable ? "is-draggable" : ""}"
                  item-parent="${item.parent_page}"
                  item-name="${item.title}"
                  item-public="${item.public || 0}"
                  item-is-hidden="${item.is_hidden || 0}"
              >
                  <div class="desk-sidebar-item standard-sidebar-item ${item.selected ? "selected" : ""}">
                      <a
                          <a
                            href="/app/${item.public ? frappe.router.slug(item.title) : "private/" + frappe.router.slug(item.title)}"
                          class="item-anchor ${item.is_editable ? "" : "block-click"}" title="${__(
        item.title
      )}"
                      >
                      
                          <span class="sidebar-item-icon" item-icon=${item.icon || "folder-normal"}>
                          ${item.workspace_icon ? '<img class="icon-md workspace-sidebar-icon" src=' + item.workspace_icon + " />" : frappe.utils.icon(
        item.icon || "folder-normal",
        "md"
      )}
                          
                          
          </span>
                          <span class="sidebar-item-label">${__(item.title)}<span>
                      </a>
                      <div class="sidebar-item-control"></div>
                  </div>
                  <div class="sidebar-child-item nested-container"></div>
              </div>
          `);
    }
    prepare_container() {
      let theme = document.documentElement.getAttribute("data-theme-mode");
      if (theme == "light") {
        $(frappe.enp_sidebar).empty();
        let list_sidebar = $(`
                <div class="list-sidebar overlay-sidebar hidden-xs hidden-sm">
                <div class="desk-sidebar list-unstyled sidebar-menu"></div>
                </div>
                `).appendTo(frappe.enp_sidebar);
        this.sidebar = list_sidebar.find(".desk-sidebar");
        this.body = this.wrapper.find(".layout-main-section");
        this.prepare_new_and_edit();
        this.setup_pages();
      } else {
        super.prepare_container();
      }
    }
    append_item(item, container) {
      let $item_container = this.sidebar_item_container(item);
      let sidebar_control = $item_container.find(".sidebar-item-control");
      this.add_sidebar_actions(item, sidebar_control);
      let pages = item.public ? this.public_pages : this.private_pages;
      let child_items = pages.filter((page) => page.parent_page == item.title);
      if (child_items.length > 0) {
        let child_container = $item_container.find(".sidebar-child-item");
        child_container.addClass("hidden");
        this.prepare_sidebar(child_items, child_container, $item_container);
      }
      $item_container.appendTo(container);
      this.sidebar_items[item.public ? "public" : "private"][item.title] = $item_container;
      if ($item_container.parent().hasClass("hidden")) {
        $item_container.parent().toggleClass("hidden");
      }
      this.add_drop_icon(item, sidebar_control, $item_container);
      if (child_items.length > 0) {
        $item_container.find(".drop-icon").first().addClass("show-in-edit-mode");
      }
    }
  };
  var wrapper = frappe.enp_sidebar;
  frappe.workspace = new frappe.views.Workspace(wrapper);
  frappe.workspace.prepare_container();

  // ../nit_theme/nit_theme/public/js/ui/widget_dialog.js
  var WidgetDialog = class {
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
        primary_action_label: this.primary_action_label || __("Add")
      });
    }
    get_title() {
      let action = this.editing ? "Edit" : "Add";
      let label = action = action + " " + frappe.model.unscrub(this.type);
      return __(label);
    }
    get_fields() {
    }
    set_default_values() {
      return this.dialog.set_values(this.values);
    }
    process_data(data) {
      return data;
    }
    setup_dialog_events() {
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
        doctype,
        on_change: () => {
        }
      });
      frappe.model.with_doctype(doctype, () => {
        this.filter_group.add_filters_to_filter_group(this.filters);
        this.hide_field("filter_area_loading");
        this.show_field("filter_area");
      });
    }
  };
  var CardDialog = class extends WidgetDialog {
    constructor(opts) {
      super(opts);
    }
    get_fields() {
      let me = this;
      return [
        {
          fieldtype: "Data",
          fieldname: "label",
          label: __("Label")
        },
        {
          fieldtype: "Data",
          fieldname: "title_color",
          label: __("Label Color")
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
          max_height: "7rem"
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
              options: ["DocType", "Page", "Report"]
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
              get_query: function(df) {
                if (df.link_type == "DocType") {
                  return {
                    filters: {
                      istable: 0
                    }
                  };
                }
              }
            },
            {
              fieldname: "label",
              fieldtype: "Data",
              in_list_view: 1,
              label: __("Label")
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
              label: "Icon"
            },
            {
              fieldname: "column_break_7",
              fieldtype: "Column Break"
            },
            {
              fieldname: "dependencies",
              fieldtype: "Data",
              label: __("Dependencies")
            },
            {
              fieldname: "only_for",
              fieldtype: "Link",
              label: __("Only for"),
              options: "Country"
            },
            {
              default: "0",
              fieldname: "onboard",
              fieldtype: "Check",
              label: __("Onboard")
            },
            {
              default: "0",
              fieldname: "is_query_report",
              fieldtype: "Check",
              label: __("Is Query Report")
            }
          ]
        }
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
          indicator: "orange"
        });
      }
      data.label = data.label ? data.label : data.chart_name;
      return data;
    }
  };
  function get_dialog_constructor(type) {
    const widget_map = {
      links: CardDialog
    };
    return widget_map[type] || WidgetDialog;
  }

  // ../nit_theme/nit_theme/public/js/ui/link_widget.js
  var LinksWidget = frappe.widget.widget_factory["links"];
  var CustomLinksWidget = class extends LinksWidget {
    constructor(opts) {
      super(opts);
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
        card_icon: this.card_icon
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
          html: true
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
            frappe.lok_adalat_msgprint();
          });
        }
        if (item.description) {
          $link.find(".link-text").popover({
            trigger: "hover",
            placement: "top",
            title: item.link_title,
            content: () => `<div class="link-description small">${__(item.description)}</div>`,
            html: true,
            delay: { show: 600, hide: 100 }
          });
        }
        return $link;
      });
      if (this.in_customize_mode) {
        this.body.empty();
      }
      this.link_list.forEach((link) => link.appendTo(this.body));
      $(this.title_field[0]).find("span").css("color", this.title_color);
      if (this.card_icon) {
        $(`
                <img src="/assets/nit_theme/images/workspace_icons/${__(this.card_icon)}.svg" />
            `).appendTo(this.action_area);
      }
    }
    edit() {
      var _a;
      const dialog_class = get_dialog_constructor(this.widget_type);
      this.edit_dialog = new dialog_class({
        for_workspace: (_a = this.options) == null ? void 0 : _a.for_workspace,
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
        primary_action_label: __("Save")
      });
      this.edit_dialog.make();
    }
  };
  frappe.widget.widget_factory["links"] = CustomLinksWidget;

  // ../nit_theme/nit_theme/public/js/ui/back.js
  var change_back_button = () => {
    let route = frappe.get_route();
    let backNavButton = document.getElementById("navBackButton");
    let home_breadcrumbs = document.getElementById("home-breadcrumbs");
    if (route[0] === "Workspaces") {
      if (backNavButton) {
        backNavButton.style.display = "none";
      }
      home_breadcrumbs.style.display = "none";
    } else {
      backNavButton.style.display = "block";
      home_breadcrumbs.style.display = "block";
    }
  };
  frappe.router.on("change", change_back_button);

  // ../nit_theme/nit_theme/public/js/ui/link.js
  frappe.ui.form.ControlLink = class CustomControlLink extends frappe.ui.form.ControlLink {
    get_filter_description() {
      return null;
    }
    make() {
      super.make();
      this.setup_popup_description();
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
      this.$down_icon.on("click", function() {
        me.$input.val("").trigger("focus");
        me.$down_icon.show();
        me.$clear_icon.hide();
      });
      this.$clear_icon.on("click", function() {
        me.$input.val("").trigger("focus");
        me.$down_icon.show();
        me.$clear_icon.hide();
      });
      this.$input.on("focus", function() {
        setTimeout(function() {
          if (me.$input.val() && me.get_options()) {
            let doctype = me.get_options();
            let name = me.get_input_value();
            me.$link.toggle(true);
            me.$link_open.attr("href", frappe.utils.get_form_link(doctype, name));
          }
          if (!me.$input.val()) {
            me.$input.val("").trigger("input");
            me.$link.toggle(false);
          }
        }, 500);
      });
      this.$input.on("blur", function() {
        setTimeout(function() {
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
      this.$input.on("awesomplete-select", function(e) {
        me.$down_icon.hide();
        me.$clear_icon.show();
      });
      this.toggle_icons();
    }
    toggle_icons() {
      let value = this.get_input_value();
      if (value) {
        this.$down_icon.hide();
        this.$clear_icon.show();
      } else {
        this.$down_icon.show();
        this.$clear_icon.hide();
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
        replace: function(item) {
          this.input.value = me.get_translated(item.label || item.value);
        },
        data: function(item) {
          return {
            label: me.get_translated(item.label || item.value),
            value: item.value
          };
        },
        filter: function() {
          return true;
        },
        item: function(item) {
          let d = this.get_item(item.value);
          if (!d.label) {
            d.label = d.value;
          }
          let _label = me.get_translated(d.label);
          let html = d.html || "<strong>" + _label + "</strong>";
          if (d.description && (me.is_title_link() || d.value !== d.description)) {
            html += '<br><span class="small">' + __(d.description) + "</span>";
          }
          return $(`<div role="option">`).on("click", (event) => {
            me.awesomplete.select(event.currentTarget, event.currentTarget);
          }).data("item.autocomplete", d).prop("aria-selected", "false").html(`<p title="${frappe.utils.escape_html(_label)}">${html}</p>`).get(0);
        },
        sort: function() {
          return 0;
        }
      });
      this.custom_awesomplete_filter && this.custom_awesomplete_filter(this.awesomplete);
      this.$input.on(
        "input",
        frappe.utils.debounce(function(e) {
          var _a;
          var doctype = me.get_options();
          if (!doctype)
            return;
          if (!me.$input.cache[doctype]) {
            me.$input.cache[doctype] = {};
          }
          var term = e.target.value;
          if (me.$input.cache[doctype][term] != null) {
            me.awesomplete.list = me.$input.cache[doctype][term];
          }
          var args = {
            txt: term,
            doctype,
            ignore_user_permissions: me.df.ignore_user_permissions,
            reference_doctype: me.get_reference_doctype() || "",
            page_length: cint((_a = frappe.boot.sysdefaults) == null ? void 0 : _a.link_field_results_limit) || 10
          };
          me.set_custom_query(args);
          frappe.call({
            type: "POST",
            method: "frappe.desk.search.search_link",
            no_spinner: true,
            args,
            callback: function(r) {
              if (!window.Cypress && !me.$input.is(":focus")) {
                return;
              }
              r.message = me.merge_duplicates(r.message);
              let filter_string = me.df.filter_description ? me.df.filter_description : args.filters ? me.get_filter_description(args.filters) : null;
              if (filter_string) {
                r.message.push({
                  html: `<span class="text-muted" style="line-height: 1.5">${filter_string}</span>`,
                  value: "",
                  action: () => {
                  }
                });
              }
              if (!me.df.only_select) {
                if (frappe.model.can_create(doctype)) {
                  r.message.push({
                    html: "<span class='link-option'><i class='fa fa-plus' style='margin-right: 5px;'></i> " + __("Create a new {0}", [__(me.get_options())]) + "</span>",
                    label: __("Create a new {0}", [__(me.get_options())]),
                    value: "create_new__link_option",
                    action: me.new_doc
                  });
                }
                let custom__link_options = frappe.ui.form.ControlLink.link_options && frappe.ui.form.ControlLink.link_options(me);
                if (custom__link_options) {
                  r.message = r.message.concat(custom__link_options);
                }
              }
              me.$input.cache[doctype][term] = r.message;
              me.awesomplete.list = me.$input.cache[doctype][term];
              me.toggle_href(doctype);
            }
          });
        }, 500)
      );
      this.$input.on("blur", function() {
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
          me.$link.toggle(false);
        }
      });
      this.$input.on("awesomplete-close", (e) => {
        this.autocomplete_open = false;
        if (!me.get_label_value()) {
          me.$link.toggle(false);
        }
      });
      this.$input.on("awesomplete-select", function(e) {
        var o = e.originalEvent;
        var item = me.awesomplete.get_item(o.text.value);
        me.autocomplete_open = false;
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
        if (me.df.remember_last_selected_value) {
          frappe.boot.user.last_selected_values[me.df.options] = item.value;
        }
        me.parse_validate_and_set_in_model(item.value, null, item.label);
      });
      this.$input.on("awesomplete-selectcomplete", function(e) {
        let o = e.originalEvent;
        if (o.text.value.indexOf("__link_option") !== -1) {
          me.$input.val("");
        }
      });
    }
    get_status(explain) {
      if (this.df.get_status) {
        return this.df.get_status(this);
      }
      if (!this.doctype && !this.docname || this.df.parenttype === "Web Form" || this.df.is_web_form) {
        let status2 = "Write";
        if (cint(this.df.hidden)) {
          if (explain)
            console.log("By Hidden: None");
          return "None";
        } else if (cint(this.df.hidden_due_to_dependency)) {
          if (explain)
            console.log("By Hidden Dependency: None");
          return "None";
        } else if (cint(this.df.read_only || this.df.is_virtual || this.df.fieldtype === "Read Only")) {
          if (explain)
            console.log("By Read Only: Read");
          status2 = "Read";
        } else if (this.grid && this.grid.display_status == "Read" || this.layout && this.layout.grid && this.layout.grid.display_status == "Read") {
          if (explain)
            console.log("By Parent Grid Read-only: Read");
          status2 = "Read";
        }
        let value2 = this.value || this.get_model_value();
        value2 = this.get_parsed_value(value2);
        if (status2 === "Read" && is_null(value2) && !["HTML", "Image", "Button"].includes(this.df.fieldtype))
          status2 = "Read";
        return status2;
      }
      var status = frappe.perm.get_field_display_status(
        this.df,
        frappe.model.get_doc(this.doctype, this.docname),
        this.perm || this.frm && this.frm.perm,
        explain
      );
      if (status === "Write" && (this.grid || this.layout && this.layout.grid && !cint(this.df.allow_on_submit))) {
        var grid = this.grid || this.layout.grid;
        if (grid.display_status == "Read") {
          status = "Read";
          if (explain)
            console.log("By Parent Grid Read-only: Read");
        }
      }
      let value = frappe.model.get_value(this.doctype, this.docname, this.df.fieldname);
      if (["Date", "Datetime"].includes(this.df.fieldtype) && value) {
        value = frappe.datetime.str_to_user(value);
      }
      value = this.get_parsed_value(value);
      return status;
    }
    setup_popup_description() {
      let $help = this.$wrapper.find("span.help");
      if (this.df.description) {
        var help_popup_div = `<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="` + this.df.description + `"><img src="/assets/nit_theme/images/info-icon.png"></div>`;
        $help.after(help_popup_div);
        this.$wrapper.find(".help-popup").tooltip();
        this.$wrapper.find(".help-box").hide();
      }
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/file_uploader.js
  frappe.ui.FileUploader = class ExtendedFileUploader extends frappe.ui.FileUploader {
    make_dialog(title) {
      super.make_dialog(title);
      this.dialog.footer.find(".btn-secondary").hide();
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/data.js
  frappe.ui.form.ControlData = class CustomControlData extends frappe.ui.form.ControlData {
    make() {
      super.make();
      this.setup_popup_description();
    }
    setup_popup_description() {
      let $help = this.$wrapper.find("span.help");
      if (this.df.description) {
        var help_popup_div = `<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="` + this.df.description + `"><img src="/assets/nit_theme/images/info-icon.png"></div>`;
        $help.after(help_popup_div);
        this.$wrapper.find(".help-popup").tooltip();
        this.$wrapper.find(".help-box").hide();
      }
    }
    get_status(explain) {
      if (this.df.get_status) {
        return this.df.get_status(this);
      }
      if (!this.doctype && !this.docname || this.df.parenttype === "Web Form" || this.df.is_web_form) {
        let status2 = "Write";
        if (cint(this.df.hidden)) {
          if (explain)
            console.log("By Hidden: None");
          return "None";
        } else if (cint(this.df.hidden_due_to_dependency)) {
          if (explain)
            console.log("By Hidden Dependency: None");
          return "None";
        } else if (cint(this.df.read_only || this.df.is_virtual || this.df.fieldtype === "Read Only")) {
          if (explain)
            console.log("By Read Only: Read");
          status2 = "Read";
        } else if (this.grid && this.grid.display_status == "Read" || this.layout && this.layout.grid && this.layout.grid.display_status == "Read") {
          if (explain)
            console.log("By Parent Grid Read-only: Read");
          status2 = "Read";
        }
        let value2 = this.value || this.get_model_value();
        value2 = this.get_parsed_value(value2);
        if (status2 === "Read" && is_null(value2) && !["HTML", "Image", "Button"].includes(this.df.fieldtype))
          status2 = "Read";
        return status2;
      }
      var status = frappe.perm.get_field_display_status(
        this.df,
        frappe.model.get_doc(this.doctype, this.docname),
        this.perm || this.frm && this.frm.perm,
        explain
      );
      if (status === "Write" && (this.grid || this.layout && this.layout.grid && !cint(this.df.allow_on_submit))) {
        var grid = this.grid || this.layout.grid;
        if (grid.display_status == "Read") {
          status = "Read";
          if (explain)
            console.log("By Parent Grid Read-only: Read");
        }
      }
      let value = frappe.model.get_value(this.doctype, this.docname, this.df.fieldname);
      if (["Date", "Datetime"].includes(this.df.fieldtype) && value) {
        value = frappe.datetime.str_to_user(value);
      }
      value = this.get_parsed_value(value);
      return status;
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/int.js
  frappe.ui.form.ControlInt = class CustomControlInt extends frappe.ui.form.ControlInt {
    get_status(explain) {
      if (this.df.get_status) {
        return this.df.get_status(this);
      }
      if (!this.doctype && !this.docname || this.df.parenttype === "Web Form" || this.df.is_web_form) {
        let status2 = "Write";
        if (cint(this.df.hidden)) {
          if (explain)
            console.log("By Hidden: None");
          return "None";
        } else if (cint(this.df.hidden_due_to_dependency)) {
          if (explain)
            console.log("By Hidden Dependency: None");
          return "None";
        } else if (cint(this.df.read_only || this.df.is_virtual || this.df.fieldtype === "Read Only")) {
          if (explain)
            console.log("By Read Only: Read");
          status2 = "Read";
        } else if (this.grid && this.grid.display_status == "Read" || this.layout && this.layout.grid && this.layout.grid.display_status == "Read") {
          if (explain)
            console.log("By Parent Grid Read-only: Read");
          status2 = "Read";
        }
        let value2 = this.value || this.get_model_value();
        value2 = this.get_parsed_value(value2);
        if (status2 === "Read" && is_null(value2) && !["HTML", "Image", "Button"].includes(this.df.fieldtype))
          status2 = "Read";
        return status2;
      }
      var status = frappe.perm.get_field_display_status(
        this.df,
        frappe.model.get_doc(this.doctype, this.docname),
        this.perm || this.frm && this.frm.perm,
        explain
      );
      if (status === "Write" && (this.grid || this.layout && this.layout.grid && !cint(this.df.allow_on_submit))) {
        var grid = this.grid || this.layout.grid;
        if (grid.display_status == "Read") {
          status = "Read";
          if (explain)
            console.log("By Parent Grid Read-only: Read");
        }
      }
      let value = frappe.model.get_value(this.doctype, this.docname, this.df.fieldname);
      if (["Date", "Datetime"].includes(this.df.fieldtype) && value) {
        value = frappe.datetime.str_to_user(value);
      }
      value = this.get_parsed_value(value);
      return status;
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/float.js
  frappe.ui.form.ControlFloat = class CustomControlFloat extends frappe.ui.form.ControlFloat {
    get_status(explain) {
      if (this.df.get_status) {
        return this.df.get_status(this);
      }
      if (!this.doctype && !this.docname || this.df.parenttype === "Web Form" || this.df.is_web_form) {
        let status2 = "Write";
        if (cint(this.df.hidden)) {
          if (explain)
            console.log("By Hidden: None");
          return "None";
        } else if (cint(this.df.hidden_due_to_dependency)) {
          if (explain)
            console.log("By Hidden Dependency: None");
          return "None";
        } else if (cint(this.df.read_only || this.df.is_virtual || this.df.fieldtype === "Read Only")) {
          if (explain)
            console.log("By Read Only: Read");
          status2 = "Read";
        } else if (this.grid && this.grid.display_status == "Read" || this.layout && this.layout.grid && this.layout.grid.display_status == "Read") {
          if (explain)
            console.log("By Parent Grid Read-only: Read");
          status2 = "Read";
        }
        let value2 = this.value || this.get_model_value();
        value2 = this.get_parsed_value(value2);
        if (status2 === "Read" && is_null(value2) && !["HTML", "Image", "Button"].includes(this.df.fieldtype))
          status2 = "Read";
        return status2;
      }
      var status = frappe.perm.get_field_display_status(
        this.df,
        frappe.model.get_doc(this.doctype, this.docname),
        this.perm || this.frm && this.frm.perm,
        explain
      );
      if (status === "Write" && (this.grid || this.layout && this.layout.grid && !cint(this.df.allow_on_submit))) {
        var grid = this.grid || this.layout.grid;
        if (grid.display_status == "Read") {
          status = "Read";
          if (explain)
            console.log("By Parent Grid Read-only: Read");
        }
      }
      let value = frappe.model.get_value(this.doctype, this.docname, this.df.fieldname);
      if (["Date", "Datetime"].includes(this.df.fieldtype) && value) {
        value = frappe.datetime.str_to_user(value);
      }
      value = this.get_parsed_value(value);
      return status;
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/currency.js
  frappe.ui.form.ControlCurrency = class CustomControlCurrency extends frappe.ui.form.ControlCurrency {
    get_status(explain) {
      if (this.df.get_status) {
        return this.df.get_status(this);
      }
      if (!this.doctype && !this.docname || this.df.parenttype === "Web Form" || this.df.is_web_form) {
        let status2 = "Write";
        if (cint(this.df.hidden)) {
          if (explain)
            console.log("By Hidden: None");
          return "None";
        } else if (cint(this.df.hidden_due_to_dependency)) {
          if (explain)
            console.log("By Hidden Dependency: None");
          return "None";
        } else if (cint(this.df.read_only || this.df.is_virtual || this.df.fieldtype === "Read Only")) {
          if (explain)
            console.log("By Read Only: Read");
          status2 = "Read";
        } else if (this.grid && this.grid.display_status == "Read" || this.layout && this.layout.grid && this.layout.grid.display_status == "Read") {
          if (explain)
            console.log("By Parent Grid Read-only: Read");
          status2 = "Read";
        }
        let value2 = this.value || this.get_model_value();
        value2 = this.get_parsed_value(value2);
        if (status2 === "Read" && is_null(value2) && !["HTML", "Image", "Button"].includes(this.df.fieldtype))
          status2 = "Read";
        return status2;
      }
      var status = frappe.perm.get_field_display_status(
        this.df,
        frappe.model.get_doc(this.doctype, this.docname),
        this.perm || this.frm && this.frm.perm,
        explain
      );
      if (status === "Write" && (this.grid || this.layout && this.layout.grid && !cint(this.df.allow_on_submit))) {
        var grid = this.grid || this.layout.grid;
        if (grid.display_status == "Read") {
          status = "Read";
          if (explain)
            console.log("By Parent Grid Read-only: Read");
        }
      }
      let value = frappe.model.get_value(this.doctype, this.docname, this.df.fieldname);
      if (["Date", "Datetime"].includes(this.df.fieldtype) && value) {
        value = frappe.datetime.str_to_user(value);
      }
      value = this.get_parsed_value(value);
      return status;
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/date.js
  frappe.ui.form.ControlDate = class CustomControlDate extends frappe.ui.form.ControlDate {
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
      super.make_picker();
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
      if (!this.doctype && !this.docname || this.df.parenttype === "Web Form" || this.df.is_web_form) {
        let status2 = "Write";
        if (cint(this.df.hidden)) {
          if (explain)
            console.log("By Hidden: None");
          return "None";
        } else if (cint(this.df.hidden_due_to_dependency)) {
          if (explain)
            console.log("By Hidden Dependency: None");
          return "None";
        } else if (cint(this.df.read_only || this.df.is_virtual || this.df.fieldtype === "Read Only")) {
          if (explain)
            console.log("By Read Only: Read");
          status2 = "Read";
        } else if (this.grid && this.grid.display_status == "Read" || this.layout && this.layout.grid && this.layout.grid.display_status == "Read") {
          if (explain)
            console.log("By Parent Grid Read-only: Read");
          status2 = "Read";
        }
        let value2 = this.value || this.get_model_value();
        value2 = this.get_parsed_value(value2);
        if (status2 === "Read" && is_null(value2) && !["HTML", "Image", "Button"].includes(this.df.fieldtype))
          status2 = "Read";
        return status2;
      }
      var status = frappe.perm.get_field_display_status(
        this.df,
        frappe.model.get_doc(this.doctype, this.docname),
        this.perm || this.frm && this.frm.perm,
        explain
      );
      if (status === "Write" && (this.grid || this.layout && this.layout.grid && !cint(this.df.allow_on_submit))) {
        var grid = this.grid || this.layout.grid;
        if (grid.display_status == "Read") {
          status = "Read";
          if (explain)
            console.log("By Parent Grid Read-only: Read");
        }
      }
      let value = frappe.model.get_value(this.doctype, this.docname, this.df.fieldname);
      if (["Date", "Datetime"].includes(this.df.fieldtype) && value) {
        value = frappe.datetime.str_to_user(value);
      }
      value = this.get_parsed_value(value);
      return status;
    }
    _getDimensions($el) {
      const offset = $el.offset();
      const zoomLevel = parseFloat(getComputedStyle(document.body).zoom) || 1;
      return {
        width: $el.outerWidth() / zoomLevel,
        height: $el.outerHeight() / zoomLevel,
        left: offset.left / zoomLevel,
        top: offset.top / zoomLevel
      };
    }
    update_datepicker_position(type_of_change) {
      if (!this.frm)
        return;
      if (!this.datepicker || !this.datepicker.$datepicker)
        return;
      setTimeout(() => {
        this.set_position();
      }, 0);
    }
    set_position() {
      const position = "bottom left";
      const dims = this._getDimensions(this.$input);
      const selfDims = this._getDimensions(this.datepicker.$datepicker);
      const pos = position.split(" ");
      let top, left;
      const offset = 20;
      const main = pos[0];
      const secondary = pos[1];
      switch (main) {
        case "top":
          top = dims.top - selfDims.height - offset;
          break;
        case "right":
          left = dims.left + dims.width + offset;
          break;
        case "bottom":
          top = dims.top + dims.height + offset;
          break;
        case "left":
          left = dims.left - selfDims.width - offset;
          break;
      }
      switch (secondary) {
        case "top":
          top = dims.top;
          break;
        case "right":
          left = dims.left + dims.width - selfDims.width;
          break;
        case "bottom":
          top = dims.top + dims.height - selfDims.height;
          break;
        case "left":
          left = dims.left;
          break;
        case "center":
          if (/left|right/.test(main)) {
            top = dims.top + dims.height / 2 - selfDims.height / 2;
          } else {
            left = dims.left + dims.width / 2 - selfDims.width / 2;
          }
      }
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
        this.$wrapper.find(".help-popup").tooltip();
        this.$wrapper.find(".help-box").hide();
      }
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/select.js
  frappe.ui.form.ControlSelect = class CustomControlSelect extends frappe.ui.form.ControlSelect {
    make_input() {
      super.make_input();
      this.setup_popup_description();
    }
    setup_popup_description() {
      let $help = this.$wrapper.find("span.help");
      if (this.df.description) {
        var help_popup_div = `<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="` + this.df.description + `"><img src="/assets/nit_theme/images/info-icon.png"></div>`;
        $help.after(help_popup_div);
        this.$wrapper.find(".help-popup").tooltip();
        this.$wrapper.find(".help-box").hide();
      }
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/table_multiselect.js
  frappe.ui.form.ControlTableMultiSelect = class CustomControlTableMultiSelect extends frappe.ui.form.ControlTableMultiSelect {
    make_input() {
      super.make_input();
      this.setup_popup_description();
    }
    setup_popup_description() {
      let $help = this.$wrapper.find("span.help");
      if (this.df.description) {
        var help_popup_div = `<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="` + this.df.description + `"><img src="/assets/nit_theme/images/info-icon.png"></div>`;
        $help.after(help_popup_div);
        this.$wrapper.find(".help-popup").tooltip();
        this.$wrapper.find(".help-box").hide();
      }
    }
  };

  // ../nit_theme/nit_theme/public/js/ui/extend_dom.js
  frappe.create_shadow_element = function(wrapper2, html, css, js) {
    let random_id = "custom-block-" + frappe.utils.get_random(5).toLowerCase();
    class CustomBlock extends HTMLElement {
      constructor() {
        var _a, _b, _c, _d, _e;
        super();
        let div = document.createElement("div");
        div.innerHTML = frappe.dom.remove_script_and_style(html);
        let link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = frappe.assets.bundled_asset("desk.bundle.css");
        let link_vue = document.createElement("link");
        link_vue.rel = "stylesheet";
        link_vue.href = frappe.assets.bundled_asset("vue.bundle.css");
        let style = document.createElement("style");
        style.textContent = css;
        let script = document.createElement("script");
        script.textContent = `
				(function() {
					let cname = ${JSON.stringify(random_id)};
					let root_element = document.querySelector(cname).shadowRoot;
					${js}
				})();
			`;
        this.attachShadow({ mode: "open" });
        (_a = this.shadowRoot) == null ? void 0 : _a.appendChild(link);
        (_b = this.shadowRoot) == null ? void 0 : _b.appendChild(link_vue);
        (_c = this.shadowRoot) == null ? void 0 : _c.appendChild(div);
        (_d = this.shadowRoot) == null ? void 0 : _d.appendChild(style);
        (_e = this.shadowRoot) == null ? void 0 : _e.appendChild(script);
      }
    }
    if (!customElements.get(random_id)) {
      customElements.define(random_id, CustomBlock);
    }
    wrapper2.innerHTML = `<${random_id}></${random_id}>`;
  };

  // ../nit_theme/nit_theme/public/js/nit_form.bundle.js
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
          Inverse: "black"
        };
        color_map[state.name] = colour_map[style];
      });
      frappe.indicator_color_map = color_map;
    });
  }
  setup_indicator_mapping();
})();
//# sourceMappingURL=nit_form.bundle.HVXEAGPT.js.map
