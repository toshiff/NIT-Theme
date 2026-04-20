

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
                  <div class="desk-sidebar-item standard-sidebar-item ${item.selected ? "selected" : ""
            }">
                      <a
                          <a
                            href="/app/${item.public
                                ? frappe.router.slug(item.title)
                                : "private/" + frappe.router.slug(item.title)
                                    }"
                          class="item-anchor ${item.is_editable ? "" : "block-click"}" title="${__(
                item.title
            )}"
                      >
                      
                          <span class="sidebar-item-icon" item-icon=${item.icon || "folder-normal"}>
                          ${item.workspace_icon
                ? '<img class="icon-md workspace-sidebar-icon" src=' +
                item.workspace_icon +
                " />"
                : frappe.utils.icon(
                    item.icon || "folder-normal",
                    "md"
                )
            }
                          
                          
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
        let theme = document.documentElement.getAttribute("data-theme-mode")
        if (theme == 'light') {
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
            super.prepare_container()
        }
    }


    append_item(item, container) {
        // let is_current_page =
        // 	frappe.router.slug(item.title) == frappe.router.slug(this.get_page_to_show().name) &&
        // 	item.public == this.get_page_to_show().public;
        // item.selected = is_current_page;
        // if (is_current_page) {
        // 	this.current_page = { name: item.title, public: item.public };
        // }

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



}



var wrapper = frappe.enp_sidebar
frappe.workspace = new frappe.views.Workspace(wrapper);
frappe.workspace.prepare_container();
