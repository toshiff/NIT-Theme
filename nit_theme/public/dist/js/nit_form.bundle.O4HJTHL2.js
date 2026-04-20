(()=>{frappe.call({method:"nit_theme.api.get_nit_maintenance_mode",callback:function(l){l.message&&(settings=l.message,settings.enable_maintenance_mode==1&&(window.location.href="/maintenance"))}});frappe.templates.navbar=`<div class="sticky-top">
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
</div>`;frappe.ui.form.ControlAttach=class extends frappe.ui.form.ControlData{make_input(){let e=this;this.$input=$('<button class="btn btn-default btn-sm btn-attach">').html(__("Attach")).prependTo(e.input_area).on({click:function(){e.on_attach_click()},attach_doc_image:function(){e.on_attach_doc_image()}}),$(`<div class="clip-icon">
				<i class="fa fa-paperclip"></i>
			</div>`).prependTo(this.input_area).on({click:function(){e.on_attach_click()}}),this.$value=$(`<div class="attached-file flex justify-between align-center">
				<div class="ellipsis">
					<i class="fa fa-paperclip"></i>
					<a class="attached-file-link" target="_blank"></a>
				</div>
				<div class="attach-div">
					<a class="btn btn-xs btn-default" data-action="reload_attachment">${__("Reload File")}</a>
					<a class="btn btn-xs btn-default" data-action="clear_attachment">${__("Clear")}</a>
				</div>
			</div>`).prependTo(e.input_area).toggle(!1),this.input=this.$input.get(0),this.set_input_attributes(),this.has_input=!0,frappe.utils.bind_actions_with_object(this.$value,this),this.toggle_reload_button(),this.setup_popup_description()}clear_attachment(){let e=this;this.frm?(e.parse_validate_and_set_in_model(null),e.refresh(),e.frm.attachments.remove_attachment_by_filename(e.value,async()=>{await e.parse_validate_and_set_in_model(null),e.refresh(),e.frm.doc.docstatus===1&&e.frm.save("Update"),this.toggle_paperclip_icon(!0)})):(this.dataurl=null,this.fileobj=null,this.set_input(null),this.parse_validate_and_set_in_model(null),this.refresh(),this.toggle_paperclip_icon(!0))}reload_attachment(){this.file_uploader&&(this.set_upload_options(),this.file_uploader=new frappe.ui.FileUploader(this.upload_options))}on_attach_click(){this.set_upload_options(),this.file_uploader=new frappe.ui.FileUploader(this.upload_options)}on_attach_doc_image(){this.set_upload_options(),this.upload_options.restrictions.allowed_file_types=["image/*"],this.file_uploader=new frappe.ui.FileUploader(this.upload_options)}set_upload_options(){let e={allow_multiple:!1,on_success:t=>{this.on_upload_complete(t),this.toggle_reload_button()},restrictions:{}};this.frm&&(e.doctype=this.frm.doctype,e.docname=this.frm.docname,e.fieldname=this.df.fieldname,e.make_attachments_public=this.frm.meta.make_attachments_public),this.df.options&&Object.assign(e,this.df.options),this.upload_options=e}set_input(e,t){if(this.last_value=this.value,this.value=e,this.value){this.$input.toggle(!1);let s=this.value.match(/^([^:]+),(.+):(.+)$/),a;s&&(a=s[1],t=s[2]+":"+s[3]),this.$value.toggle(!0).find(".attached-file-link").html(a||this.value).attr("href",t||this.value),this.toggle_paperclip_icon(!1)}else this.$input.toggle(!0),this.$value.toggle(!1),this.toggle_paperclip_icon(!0)}get_value(){return this.value||null}async on_upload_complete(e){this.frm&&(await this.parse_validate_and_set_in_model(e.file_url),this.frm.attachments.update_attachment(e)),this.set_value(e.file_url),this.toggle_paperclip_icon(!1)}toggle_reload_button(){this.$value.find('[data-action="reload_attachment"]').toggle(this.file_uploader&&this.file_uploader.uploader.files.length>0)}toggle_paperclip_icon(e=!0){$(this.input_area).find(".clip-icon").toggle(e)}setup_popup_description(){let e=this.$wrapper.find("span.help");if(this.df.description){var t='<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="'+this.df.description+'"><img src="/assets/enp_theme/images/info-icon.png"></div>';e.after(t),this.$wrapper.find(".help-popup").tooltip(),this.$wrapper.find(".help-box").hide()}}};$(document).ready(function(){var l=parseFloat(localStorage.getItem("zoomLevel"))||1;function e(){$("body").css("zoom",l)}e(),$("#zoom-in").click(function(){l<1.3&&(l+=.1,l=Math.min(l,1.3),localStorage.setItem("zoomLevel",l),e())}),$("#zoom-out").click(function(){l>.8&&(l-=.1,l=Math.max(l,.8),localStorage.setItem("zoomLevel",l),e())})});frappe.ui.form.Form=class extends frappe.ui.form.Form{trigger_onload(){super.trigger_onload(),this.setup_bottom_actions()}onload_post_render(){super.onload_post_render(),this.is_new()&&this.page.clear_indicator(),this.updatePlaceholders()}setup_bottom_actions(){$(".bottom-action-card").remove();let e=$("<div>",{class:"flex col page-actions justify-content-end bottom-action-card standard-actions"});if(this.layout.tabs.length&&this.doc.__islocal==1){let t=this;this.nextButton=$("<button/>",{text:"Save & Next",class:"btn btn-primary primary-action mr-4",click:function(){t.save_and_next()}}),e.append(this.nextButton),this.page.btn_primary.hide()}e.append(this.page.custom_actions),e.append(this.page.btn_primary),e.append(this.page.btn_secondary),this.layout.wrapper.find(".form-page").append(e)}save_and_next(){let e=$(this.active_tab_map[this.docname].tab_link[0]).next(".nav-item.show");this.validate_current_tab_fields()&&(e.length&&e[0].children.length?$(e[0].children[0]).click():this.save())}toggle_next_button(e){let t=this.get_active_tab().label,s=this.layout.tabs.filter(a=>!a.hidden);s.length>0&&s[s.length-1].label==t?(this.page.btn_primary.show(),this.nextButton&&this.nextButton.hide()):(this.page.btn_primary.hide(),this.nextButton&&this.nextButton.show())}set_active_tab(e){super.set_active_tab(e),this.toggle_next_button(e)}validate_current_tab_fields(){let e=$(this.layout.tab_link_container.find(".nav-link.active")).text().trim();var t=!0;let s=[];return $.each(this.fields_dict,function(a,i){if(i.tab&&i.tab.label==e&&(i.df.reqd&&i.df.hidden==0&&!this.doc[a]&&(t=!1,s.push(i.df.label)),(i.df.fieldtype=="Table"||i.df.fieldtype=="Table MultiSelect")&&i.df.reqd&&i.df.hidden==0)){let o=this.doc[a]||[];o.length===0?(t=!1,s.push(i.df.label)):o.forEach((n,r)=>{frappe.meta.get_docfields(i.df.options).forEach(d=>{d.reqd&&!n[d.fieldname]&&(t=!1,s.push(`${i.df.label} (Row ${r+1}): ${d.label}`))})})}}),t?!0:(frappe.msgprint({title:__("Validation Error"),indicator:"red",message:`Please fill all mandatory fields before proceeding: ${s.join(", ")}`}),!1)}updatePlaceholders(){document.querySelectorAll(".input-with-feedback").forEach(e=>{let t=e.getAttribute("data-fieldtype"),a=e.closest(".frappe-control").querySelector("label.control-label"),i=a?a.textContent.trim():"Field";t==="Link"?e.setAttribute("placeholder","Select "+i):["Data","Phone","Float","Integer","Small Text","Currency"].includes(t)?e.setAttribute("placeholder","Enter "+i):t==="Date"?e.setAttribute("placeholder","Select Date"):(t==="Table MultiSelect"||t==="Autocomplete")&&e.setAttribute("placeholder","Select "+i)})}};frappe.enp_sidebar=$("<div class='enp-sidebar' data-page='Workspace' data-page-route='Workspaces'>").appendTo("body");frappe.views.Workspace=class extends frappe.views.Workspace{sidebar_item_container(e){return $(`
              <div
                  class="sidebar-item-container ${e.is_editable?"is-draggable":""}"
                  item-parent="${e.parent_page}"
                  item-name="${e.title}"
                  item-public="${e.public||0}"
                  item-is-hidden="${e.is_hidden||0}"
              >
                  <div class="desk-sidebar-item standard-sidebar-item ${e.selected?"selected":""}">
                      <a
                          <a
                            href="/app/${e.public?frappe.router.slug(e.title):"private/"+frappe.router.slug(e.title)}"
                          class="item-anchor ${e.is_editable?"":"block-click"}" title="${__(e.title)}"
                      >
                      
                          <span class="sidebar-item-icon" item-icon=${e.icon||"folder-normal"}>
                          ${e.workspace_icon?'<img class="icon-md workspace-sidebar-icon" src='+e.workspace_icon+" />":frappe.utils.icon(e.icon||"folder-normal","md")}
                          
                          
          </span>
                          <span class="sidebar-item-label">${__(e.title)}<span>
                      </a>
                      <div class="sidebar-item-control"></div>
                  </div>
                  <div class="sidebar-child-item nested-container"></div>
              </div>
          `)}prepare_container(){if(document.documentElement.getAttribute("data-theme-mode")=="light"){$(frappe.enp_sidebar).empty();let t=$(`
                <div class="list-sidebar overlay-sidebar hidden-xs hidden-sm">
                <div class="desk-sidebar list-unstyled sidebar-menu"></div>
                </div>
                `).appendTo(frappe.enp_sidebar);this.sidebar=t.find(".desk-sidebar"),this.body=this.wrapper.find(".layout-main-section"),this.prepare_new_and_edit(),this.setup_pages()}else super.prepare_container()}append_item(e,t){let s=this.sidebar_item_container(e),a=s.find(".sidebar-item-control");this.add_sidebar_actions(e,a);let o=(e.public?this.public_pages:this.private_pages).filter(n=>n.parent_page==e.title);if(o.length>0){let n=s.find(".sidebar-child-item");n.addClass("hidden"),this.prepare_sidebar(o,n,s)}s.appendTo(t),this.sidebar_items[e.public?"public":"private"][e.title]=s,s.parent().hasClass("hidden")&&s.parent().toggleClass("hidden"),this.add_drop_icon(e,a,s),o.length>0&&s.find(".drop-icon").first().addClass("show-in-edit-mode")}};var w=frappe.enp_sidebar;frappe.workspace=new frappe.views.Workspace(w);frappe.workspace.prepare_container();var p=class{constructor(e){Object.assign(this,e),this.editing=Boolean(this.values&&Object.keys(this.values).length)}make(){this.make_dialog(),this.setup_dialog_events(),this.dialog.show(),window.cur_dialog=this.dialog,this.editing&&this.set_default_values()}make_dialog(){this.dialog=new frappe.ui.Dialog({title:this.get_title(),fields:this.get_fields(),primary_action:e=>{e=this.process_data(e),!this.editing&&!e.name&&(e.name=`${this.type}-${this.label}-${frappe.utils.get_random(20)}`),this.dialog.hide(),this.primary_action(e)},primary_action_label:this.primary_action_label||__("Add")})}get_title(){let e=this.editing?"Edit":"Add",t=e=e+" "+frappe.model.unscrub(this.type);return __(t)}get_fields(){}set_default_values(){return this.dialog.set_values(this.values)}process_data(e){return e}setup_dialog_events(){}hide_field(e){this.dialog.set_df_property(e,"hidden",!0)}show_field(e){this.dialog.set_df_property(e,"hidden",!1)}setup_filter(e){this.filter_group&&(this.filter_group.wrapper.empty(),delete this.filter_group);let t=this.dialog.get_field("filter_area_loading").$wrapper;$(`<span class="text-muted">${__("Loading Filters...")}</span>`).appendTo(t),this.filters=[],this.generate_filter_from_json&&this.generate_filter_from_json(),this.filter_group=new frappe.ui.FilterGroup({parent:this.dialog.get_field("filter_area").$wrapper,doctype:e,on_change:()=>{}}),frappe.model.with_doctype(e,()=>{this.filter_group.add_filters_to_filter_group(this.filters),this.hide_field("filter_area_loading"),this.show_field("filter_area")})}},u=class extends p{constructor(e){super(e)}get_fields(){let e=this;return[{fieldtype:"Data",fieldname:"label",label:__("Label")},{fieldtype:"Data",fieldname:"title_color",label:__("Label Color")},{fieldtype:"Data",fieldname:"card_icon",label:__("Card Icon")},{fieldtype:"HTML Editor",fieldname:"description",label:__("Description"),max_height:"7rem"},{fieldname:"links",fieldtype:"Table",label:__("Card Links"),editable_grid:1,data:e.values?JSON.parse(e.values.links):[],get_data:()=>e.values?JSON.parse(e.values.links):[],fields:[{fieldname:"link_type",fieldtype:"Select",in_list_view:1,label:__("Link Type"),reqd:1,options:["DocType","Page","Report"]},{fieldname:"link_to",fieldtype:"Dynamic Link",in_list_view:1,label:__("Link To"),reqd:1,get_options:t=>t.doc.link_type,get_query:function(t){if(t.link_type=="DocType")return{filters:{istable:0}}}},{fieldname:"label",fieldtype:"Data",in_list_view:1,label:__("Label")},{fieldname:"doctype_view",fieldtype:"Select",label:__("DocType View"),options:`
New
List`},{fieldname:"icon",fieldtype:"Icon",label:"Icon"},{fieldname:"column_break_7",fieldtype:"Column Break"},{fieldname:"dependencies",fieldtype:"Data",label:__("Dependencies")},{fieldname:"only_for",fieldtype:"Link",label:__("Only for"),options:"Country"},{default:"0",fieldname:"onboard",fieldtype:"Check",label:__("Onboard")},{default:"0",fieldname:"is_query_report",fieldtype:"Check",label:__("Is Query Report")}]}]}process_data(e){let t="";return e.links?e.links.map((s,a)=>{let i=a+1;s.link_type||(t=__("Following fields have missing values")+": <br><br><ul>",t+=`<li>${__("Link Type in Row")} ${i}</li>`),s.link_to||(t+=`<li>${__("Link To in Row")} ${i}</li>`),s.label=s.label?s.label:s.link_to}):t=__("You must add atleast one link."),t&&(t+="</ul>",frappe.throw({message:__(t),title:__("Missing Values Required"),indicator:"orange"})),e.label=e.label?e.label:e.chart_name,e}};function _(l){return{links:u}[l]||p}var k=frappe.widget.widget_factory.links,c=class extends k{constructor(e){super(e)}get_config(){return{name:this.name,links:JSON.stringify(this.links),link_count:this.links.length,label:this.label,hidden:this.hidden,description:this.description,title_color:this.title_color,card_icon:this.card_icon}}set_body(){this.options||(this.options={},this.options.links=this.links),this.widget.addClass("links-widget-box"),this.description&&$(`
				<button class="btn-reset card-description-btn ml-2">
					${frappe.utils.icon("help","sm")}
				</button>
			`).appendTo(this.widget.find(".widget-title")).popover({trigger:"hover",placement:"top",content:()=>`<div class="card-description small">${__(this.description)}</div>`,html:!0});let e=i=>i.dependencies&&i.incomplete_dependencies,t=i=>e(i)?"disabled-link":"",s=i=>i.open_count?"red":i.onboard?i.count?"blue":"yellow":"gray",a=i=>e(i)?`<span class="link-content ellipsis disabled-link">${i.link_title}</span>
					<div class="module-link-popover popover fade top in" role="tooltip" style="display: none;">
						<div class="arrow"></div>
						<h3 class="popover-title" style="display: none;"></h3>
						<div class="popover-content" style="padding: 12px;">
							<div class="small text-muted">${__("You need to create these first: ")}</div>
							<div class="small">${i.incomplete_dependencies.join(", ")}</div>
						</div>
					</div>`:i.youtube_id?`
					<span class="link-content help-video-link ellipsis" data-youtubeid="${i.youtube_id}">
						${i.link_title}
					</span>
				`:`
				<span class="link-content ellipsis">
					<span class="link-text">${i.link_title}</span>
					${frappe.utils.icon("es-line-arrow-up-right","xs","","","ml-2")}
				</span>
			`;this.link_list=this.links.map(i=>{let o={name:i.link_to,type:i.link_type,doctype:i.doctype,is_query_report:i.is_query_report,report_ref_doctype:i.report_ref_doctype,doc_view:i.doctype_view};i.link_type.toLowerCase()=="report"&&!i.is_query_report&&(o.doctype=i.dependencies);let n=frappe.utils.generate_route(o);i.link_title=i.label?i.label:i.name;let r=$(`
                    <a href="${i.restrict_on_lok_adalat==1?"javascript:void(0);":n}" class="link-item ellipsis ${i.restrict_on_lok_adalat==1?"disabled":""}
                    ${i.onboard?"onboard-spotlight":""} ${t(i)}"
                    type="${i.type}" title="${i.link_title}"
                    >
                    ${a(i)}
                    </a>
                    `);return i.restrict_on_lok_adalat==1&&r.on("click",()=>{frappe.lok_adalat_msgprint()}),i.description&&r.find(".link-text").popover({trigger:"hover",placement:"top",title:i.link_title,content:()=>`<div class="link-description small">${__(i.description)}</div>`,html:!0,delay:{show:600,hide:100}}),r}),this.in_customize_mode&&this.body.empty(),this.link_list.forEach(i=>i.appendTo(this.body)),$(this.title_field[0]).find("span").css("color",this.title_color),this.card_icon&&$(`
                <img src="/assets/nit_theme/images/workspace_icons/${__(this.card_icon)}.svg" />
            `).appendTo(this.action_area)}edit(){var t;let e=_(this.widget_type);this.edit_dialog=new e({for_workspace:(t=this.options)==null?void 0:t.for_workspace,label:this.label,type:this.widget_type,values:this.get_config(),primary_action:s=>{Object.assign(this,s),s.name=this.name,this.new=!0,this.refresh(),this.options.on_edit&&this.options.on_edit(s)},primary_action_label:__("Save")}),this.edit_dialog.make()}};frappe.widget.widget_factory.links=c;var R=()=>{let l=frappe.get_route(),e=document.getElementById("navBackButton"),t=document.getElementById("home-breadcrumbs");l[0]==="Workspaces"?(e&&(e.style.display="none"),t.style.display="none"):(e.style.display="block",t.style.display="block")};frappe.router.on("change",R);frappe.ui.form.ControlLink=class extends frappe.ui.form.ControlLink{get_filter_description(){return null}make(){super.make(),this.setup_popup_description()}make_input(){var e=this;$(`<div class="link-field ui-front" style="position: relative;">
			<input type="text" class="input-with-feedback form-control">
            <div class="down-icon">
                <a class="" title="${__("Select")}">
                    ${frappe.utils.icon("down","sm")}
                </a>
            </div>
            <div class="clear-icon">
                <a class="" title="${__("Clear")}">
                    ${frappe.utils.icon("close","sm")}
                </a>
            </div>
			<span class="link-btn">
				<a class="btn-open no-decoration" title="${__("Open Link")}">
					${frappe.utils.icon("arrow-right","xs")}
				</a>
			</span>
		</div>`).prependTo(this.input_area),this.$input_area=$(this.input_area),this.$input=this.$input_area.find("input"),this.$link=this.$input_area.find(".link-btn"),this.$clear_icon=this.$input_area.find(".clear-icon"),this.$down_icon=this.$input_area.find(".down-icon"),this.$link_open=this.$link.find(".btn-open"),this.set_input_attributes(),this.$down_icon.on("click",function(){e.$input.val("").trigger("focus"),e.$down_icon.show(),e.$clear_icon.hide()}),this.$clear_icon.on("click",function(){e.$input.val("").trigger("focus"),e.$down_icon.show(),e.$clear_icon.hide()}),this.$input.on("focus",function(){setTimeout(function(){if(e.$input.val()&&e.get_options()){let t=e.get_options(),s=e.get_input_value();e.$link.toggle(!0),e.$link_open.attr("href",frappe.utils.get_form_link(t,s))}e.$input.val()||(e.$input.val("").trigger("input"),e.$link.toggle(!1))},500)}),this.$input.on("blur",function(){setTimeout(function(){e.$link.toggle(!1)},500)}),this.$input.attr("data-target",this.df.options),this.input=this.$input.get(0),this.has_input=!0,this.translate_values=!0,this.setup_buttons(),this.setup_awesomeplete(),this.bind_change_event(),this.$input.on("awesomplete-select",function(t){e.$down_icon.hide(),e.$clear_icon.show()}),this.toggle_icons()}toggle_icons(){this.get_input_value()?(this.$down_icon.hide(),this.$clear_icon.show()):(this.$down_icon.show(),this.$clear_icon.hide())}setup_awesomeplete(){let e=this;this.$input.cache={},this.awesomplete=new Awesomplete(e.input,{tabSelect:!0,minChars:0,maxItems:99,autoFirst:!0,list:[],replace:function(t){this.input.value=e.get_translated(t.label||t.value)},data:function(t){return{label:e.get_translated(t.label||t.value),value:t.value}},filter:function(){return!0},item:function(t){let s=this.get_item(t.value);s.label||(s.label=s.value);let a=e.get_translated(s.label),i=s.html||"<strong>"+a+"</strong>";return s.description&&(e.is_title_link()||s.value!==s.description)&&(i+='<br><span class="small">'+__(s.description)+"</span>"),$('<div role="option">').on("click",o=>{e.awesomplete.select(o.currentTarget,o.currentTarget)}).data("item.autocomplete",s).prop("aria-selected","false").html(`<p title="${frappe.utils.escape_html(a)}">${i}</p>`).get(0)},sort:function(){return 0}}),this.custom_awesomplete_filter&&this.custom_awesomplete_filter(this.awesomplete),this.$input.on("input",frappe.utils.debounce(function(t){var o;var s=e.get_options();if(!!s){e.$input.cache[s]||(e.$input.cache[s]={});var a=t.target.value;e.$input.cache[s][a]!=null&&(e.awesomplete.list=e.$input.cache[s][a]);var i={txt:a,doctype:s,ignore_user_permissions:e.df.ignore_user_permissions,reference_doctype:e.get_reference_doctype()||"",page_length:cint((o=frappe.boot.sysdefaults)==null?void 0:o.link_field_results_limit)||10};e.set_custom_query(i),frappe.call({type:"POST",method:"frappe.desk.search.search_link",no_spinner:!0,args:i,callback:function(n){if(!window.Cypress&&!e.$input.is(":focus"))return;n.message=e.merge_duplicates(n.message);let r=e.df.filter_description?e.df.filter_description:i.filters?e.get_filter_description(i.filters):null;if(r&&n.message.push({html:`<span class="text-muted" style="line-height: 1.5">${r}</span>`,value:"",action:()=>{}}),!e.df.only_select){frappe.model.can_create(s)&&n.message.push({html:"<span class='link-option'><i class='fa fa-plus' style='margin-right: 5px;'></i> "+__("Create a new {0}",[__(e.get_options())])+"</span>",label:__("Create a new {0}",[__(e.get_options())]),value:"create_new__link_option",action:e.new_doc});let d=frappe.ui.form.ControlLink.link_options&&frappe.ui.form.ControlLink.link_options(e);d&&(n.message=n.message.concat(d))}e.$input.cache[s][a]=n.message,e.awesomplete.list=e.$input.cache[s][a],e.toggle_href(s)}})}},500)),this.$input.on("blur",function(){if(e.selected){e.selected=!1;return}let t=e.get_input_value(),s=e.get_label_value(),a=e.last_value||"",i=e.label||"";t!==a&&e.parse_validate_and_set_in_model(t,null,s)}),this.$input.on("awesomplete-open",()=>{this.autocomplete_open=!0,e.get_label_value()||e.$link.toggle(!1)}),this.$input.on("awesomplete-close",t=>{this.autocomplete_open=!1,e.get_label_value()||e.$link.toggle(!1)}),this.$input.on("awesomplete-select",function(t){var s=t.originalEvent,a=e.awesomplete.get_item(s.text.value);e.autocomplete_open=!1;let i=9;if(t.keyCode===i)return t.preventDefault(),e.awesomplete.close(),!1;a.action&&(a.value="",a.label="",a.action.apply(e)),e.df.remember_last_selected_value&&(frappe.boot.user.last_selected_values[e.df.options]=a.value),e.parse_validate_and_set_in_model(a.value,null,a.label)}),this.$input.on("awesomplete-selectcomplete",function(t){t.originalEvent.text.value.indexOf("__link_option")!==-1&&e.$input.val("")})}get_status(e){if(this.df.get_status)return this.df.get_status(this);if(!this.doctype&&!this.docname||this.df.parenttype==="Web Form"||this.df.is_web_form){let i="Write";if(cint(this.df.hidden))return e&&console.log("By Hidden: None"),"None";if(cint(this.df.hidden_due_to_dependency))return e&&console.log("By Hidden Dependency: None"),"None";cint(this.df.read_only||this.df.is_virtual||this.df.fieldtype==="Read Only")?(e&&console.log("By Read Only: Read"),i="Read"):(this.grid&&this.grid.display_status=="Read"||this.layout&&this.layout.grid&&this.layout.grid.display_status=="Read")&&(e&&console.log("By Parent Grid Read-only: Read"),i="Read");let o=this.value||this.get_model_value();return o=this.get_parsed_value(o),i==="Read"&&is_null(o)&&!["HTML","Image","Button"].includes(this.df.fieldtype)&&(i="Read"),i}var t=frappe.perm.get_field_display_status(this.df,frappe.model.get_doc(this.doctype,this.docname),this.perm||this.frm&&this.frm.perm,e);if(t==="Write"&&(this.grid||this.layout&&this.layout.grid&&!cint(this.df.allow_on_submit))){var s=this.grid||this.layout.grid;s.display_status=="Read"&&(t="Read",e&&console.log("By Parent Grid Read-only: Read"))}let a=frappe.model.get_value(this.doctype,this.docname,this.df.fieldname);return["Date","Datetime"].includes(this.df.fieldtype)&&a&&(a=frappe.datetime.str_to_user(a)),a=this.get_parsed_value(a),t}setup_popup_description(){let e=this.$wrapper.find("span.help");if(this.df.description){var t='<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="'+this.df.description+'"><img src="/assets/nit_theme/images/info-icon.png"></div>';e.after(t),this.$wrapper.find(".help-popup").tooltip(),this.$wrapper.find(".help-box").hide()}}};frappe.ui.FileUploader=class extends frappe.ui.FileUploader{make_dialog(e){super.make_dialog(e),this.dialog.footer.find(".btn-secondary").hide()}};frappe.ui.form.ControlData=class extends frappe.ui.form.ControlData{make(){super.make(),this.setup_popup_description()}setup_popup_description(){let e=this.$wrapper.find("span.help");if(this.df.description){var t='<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="'+this.df.description+'"><img src="/assets/nit_theme/images/info-icon.png"></div>';e.after(t),this.$wrapper.find(".help-popup").tooltip(),this.$wrapper.find(".help-box").hide()}}get_status(e){if(this.df.get_status)return this.df.get_status(this);if(!this.doctype&&!this.docname||this.df.parenttype==="Web Form"||this.df.is_web_form){let i="Write";if(cint(this.df.hidden))return e&&console.log("By Hidden: None"),"None";if(cint(this.df.hidden_due_to_dependency))return e&&console.log("By Hidden Dependency: None"),"None";cint(this.df.read_only||this.df.is_virtual||this.df.fieldtype==="Read Only")?(e&&console.log("By Read Only: Read"),i="Read"):(this.grid&&this.grid.display_status=="Read"||this.layout&&this.layout.grid&&this.layout.grid.display_status=="Read")&&(e&&console.log("By Parent Grid Read-only: Read"),i="Read");let o=this.value||this.get_model_value();return o=this.get_parsed_value(o),i==="Read"&&is_null(o)&&!["HTML","Image","Button"].includes(this.df.fieldtype)&&(i="Read"),i}var t=frappe.perm.get_field_display_status(this.df,frappe.model.get_doc(this.doctype,this.docname),this.perm||this.frm&&this.frm.perm,e);if(t==="Write"&&(this.grid||this.layout&&this.layout.grid&&!cint(this.df.allow_on_submit))){var s=this.grid||this.layout.grid;s.display_status=="Read"&&(t="Read",e&&console.log("By Parent Grid Read-only: Read"))}let a=frappe.model.get_value(this.doctype,this.docname,this.df.fieldname);return["Date","Datetime"].includes(this.df.fieldtype)&&a&&(a=frappe.datetime.str_to_user(a)),a=this.get_parsed_value(a),t}};frappe.ui.form.ControlInt=class extends frappe.ui.form.ControlInt{get_status(e){if(this.df.get_status)return this.df.get_status(this);if(!this.doctype&&!this.docname||this.df.parenttype==="Web Form"||this.df.is_web_form){let i="Write";if(cint(this.df.hidden))return e&&console.log("By Hidden: None"),"None";if(cint(this.df.hidden_due_to_dependency))return e&&console.log("By Hidden Dependency: None"),"None";cint(this.df.read_only||this.df.is_virtual||this.df.fieldtype==="Read Only")?(e&&console.log("By Read Only: Read"),i="Read"):(this.grid&&this.grid.display_status=="Read"||this.layout&&this.layout.grid&&this.layout.grid.display_status=="Read")&&(e&&console.log("By Parent Grid Read-only: Read"),i="Read");let o=this.value||this.get_model_value();return o=this.get_parsed_value(o),i==="Read"&&is_null(o)&&!["HTML","Image","Button"].includes(this.df.fieldtype)&&(i="Read"),i}var t=frappe.perm.get_field_display_status(this.df,frappe.model.get_doc(this.doctype,this.docname),this.perm||this.frm&&this.frm.perm,e);if(t==="Write"&&(this.grid||this.layout&&this.layout.grid&&!cint(this.df.allow_on_submit))){var s=this.grid||this.layout.grid;s.display_status=="Read"&&(t="Read",e&&console.log("By Parent Grid Read-only: Read"))}let a=frappe.model.get_value(this.doctype,this.docname,this.df.fieldname);return["Date","Datetime"].includes(this.df.fieldtype)&&a&&(a=frappe.datetime.str_to_user(a)),a=this.get_parsed_value(a),t}};frappe.ui.form.ControlFloat=class extends frappe.ui.form.ControlFloat{get_status(e){if(this.df.get_status)return this.df.get_status(this);if(!this.doctype&&!this.docname||this.df.parenttype==="Web Form"||this.df.is_web_form){let i="Write";if(cint(this.df.hidden))return e&&console.log("By Hidden: None"),"None";if(cint(this.df.hidden_due_to_dependency))return e&&console.log("By Hidden Dependency: None"),"None";cint(this.df.read_only||this.df.is_virtual||this.df.fieldtype==="Read Only")?(e&&console.log("By Read Only: Read"),i="Read"):(this.grid&&this.grid.display_status=="Read"||this.layout&&this.layout.grid&&this.layout.grid.display_status=="Read")&&(e&&console.log("By Parent Grid Read-only: Read"),i="Read");let o=this.value||this.get_model_value();return o=this.get_parsed_value(o),i==="Read"&&is_null(o)&&!["HTML","Image","Button"].includes(this.df.fieldtype)&&(i="Read"),i}var t=frappe.perm.get_field_display_status(this.df,frappe.model.get_doc(this.doctype,this.docname),this.perm||this.frm&&this.frm.perm,e);if(t==="Write"&&(this.grid||this.layout&&this.layout.grid&&!cint(this.df.allow_on_submit))){var s=this.grid||this.layout.grid;s.display_status=="Read"&&(t="Read",e&&console.log("By Parent Grid Read-only: Read"))}let a=frappe.model.get_value(this.doctype,this.docname,this.df.fieldname);return["Date","Datetime"].includes(this.df.fieldtype)&&a&&(a=frappe.datetime.str_to_user(a)),a=this.get_parsed_value(a),t}};frappe.ui.form.ControlCurrency=class extends frappe.ui.form.ControlCurrency{get_status(e){if(this.df.get_status)return this.df.get_status(this);if(!this.doctype&&!this.docname||this.df.parenttype==="Web Form"||this.df.is_web_form){let i="Write";if(cint(this.df.hidden))return e&&console.log("By Hidden: None"),"None";if(cint(this.df.hidden_due_to_dependency))return e&&console.log("By Hidden Dependency: None"),"None";cint(this.df.read_only||this.df.is_virtual||this.df.fieldtype==="Read Only")?(e&&console.log("By Read Only: Read"),i="Read"):(this.grid&&this.grid.display_status=="Read"||this.layout&&this.layout.grid&&this.layout.grid.display_status=="Read")&&(e&&console.log("By Parent Grid Read-only: Read"),i="Read");let o=this.value||this.get_model_value();return o=this.get_parsed_value(o),i==="Read"&&is_null(o)&&!["HTML","Image","Button"].includes(this.df.fieldtype)&&(i="Read"),i}var t=frappe.perm.get_field_display_status(this.df,frappe.model.get_doc(this.doctype,this.docname),this.perm||this.frm&&this.frm.perm,e);if(t==="Write"&&(this.grid||this.layout&&this.layout.grid&&!cint(this.df.allow_on_submit))){var s=this.grid||this.layout.grid;s.display_status=="Read"&&(t="Read",e&&console.log("By Parent Grid Read-only: Read"))}let a=frappe.model.get_value(this.doctype,this.docname,this.df.fieldname);return["Date","Datetime"].includes(this.df.fieldtype)&&a&&(a=frappe.datetime.str_to_user(a)),a=this.get_parsed_value(a),t}};frappe.ui.form.ControlDate=class extends frappe.ui.form.ControlDate{make_input(){super.make_input(),this.make_picker(),$(`<div class="date-icon">
            <i class="fa fa-calendar"></i>
		</div>`).prependTo(this.input_area);var e=this;this.$input_area=$(this.input_area),this.$date_icon=this.$input_area.find(".date-icon"),this.$date_icon.on("click",()=>{e.$input.val("").trigger("focus")}),this.setup_popup_description()}make_picker(){super.make_picker(),this.datepicker&&(this.datepicker.opts.onChangeMonth=()=>this.update_datepicker_position("onChangeMonth"),this.datepicker.opts.onChangeYear=()=>this.update_datepicker_position("onChangeYear"),this.datepicker.opts.onChangeDecade=()=>this.update_datepicker_position("onChangeDecade"),this.datepicker.opts.onChangeView=()=>this.update_datepicker_position("onChangeView"))}get_status(e){if(this.df.get_status)return this.df.get_status(this);if(!this.doctype&&!this.docname||this.df.parenttype==="Web Form"||this.df.is_web_form){let i="Write";if(cint(this.df.hidden))return e&&console.log("By Hidden: None"),"None";if(cint(this.df.hidden_due_to_dependency))return e&&console.log("By Hidden Dependency: None"),"None";cint(this.df.read_only||this.df.is_virtual||this.df.fieldtype==="Read Only")?(e&&console.log("By Read Only: Read"),i="Read"):(this.grid&&this.grid.display_status=="Read"||this.layout&&this.layout.grid&&this.layout.grid.display_status=="Read")&&(e&&console.log("By Parent Grid Read-only: Read"),i="Read");let o=this.value||this.get_model_value();return o=this.get_parsed_value(o),i==="Read"&&is_null(o)&&!["HTML","Image","Button"].includes(this.df.fieldtype)&&(i="Read"),i}var t=frappe.perm.get_field_display_status(this.df,frappe.model.get_doc(this.doctype,this.docname),this.perm||this.frm&&this.frm.perm,e);if(t==="Write"&&(this.grid||this.layout&&this.layout.grid&&!cint(this.df.allow_on_submit))){var s=this.grid||this.layout.grid;s.display_status=="Read"&&(t="Read",e&&console.log("By Parent Grid Read-only: Read"))}let a=frappe.model.get_value(this.doctype,this.docname,this.df.fieldname);return["Date","Datetime"].includes(this.df.fieldtype)&&a&&(a=frappe.datetime.str_to_user(a)),a=this.get_parsed_value(a),t}_getDimensions(e){let t=e.offset(),s=parseFloat(getComputedStyle(document.body).zoom)||1;return{width:e.outerWidth()/s,height:e.outerHeight()/s,left:t.left/s,top:t.top/s}}update_datepicker_position(e){!this.frm||!this.datepicker||!this.datepicker.$datepicker||setTimeout(()=>{this.set_position()},0)}set_position(){let e="bottom left",t=this._getDimensions(this.$input),s=this._getDimensions(this.datepicker.$datepicker),a=e.split(" "),i,o,n=20,r=a[0],d=a[1];switch(r){case"top":i=t.top-s.height-n;break;case"right":o=t.left+t.width+n;break;case"bottom":i=t.top+t.height+n;break;case"left":o=t.left-s.width-n;break}switch(d){case"top":i=t.top;break;case"right":o=t.left+t.width-s.width;break;case"bottom":i=t.top+t.height-s.height;break;case"left":o=t.left;break;case"center":/left|right/.test(r)?i=t.top+t.height/2-s.height/2:o=t.left+t.width/2-s.width/2}this.datepicker.$datepicker.css({left:o||0,top:i||0})}setup_popup_description(){let e=this.$wrapper.find("span.help");if(this.df.description){var t='<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="'+this.df.description+'"><img src="/assets/nit_theme/images/info-icon.png"></div>';e.after(t),this.$wrapper.find(".help-popup").tooltip(),this.$wrapper.find(".help-box").hide()}}};frappe.ui.form.ControlSelect=class extends frappe.ui.form.ControlSelect{make_input(){super.make_input(),this.setup_popup_description()}setup_popup_description(){let e=this.$wrapper.find("span.help");if(this.df.description){var t='<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="'+this.df.description+'"><img src="/assets/nit_theme/images/info-icon.png"></div>';e.after(t),this.$wrapper.find(".help-popup").tooltip(),this.$wrapper.find(".help-box").hide()}}};frappe.ui.form.ControlTableMultiSelect=class extends frappe.ui.form.ControlTableMultiSelect{make_input(){super.make_input(),this.setup_popup_description()}setup_popup_description(){let e=this.$wrapper.find("span.help");if(this.df.description){var t='<div class="help-popup" style="float:right;cursor:pointer;" data-toggle="tooltip" data-placement="top" title="'+this.df.description+'"><img src="/assets/nit_theme/images/info-icon.png"></div>';e.after(t),this.$wrapper.find(".help-popup").tooltip(),this.$wrapper.find(".help-box").hide()}}};frappe.create_shadow_element=function(l,e,t,s){let a="custom-block-"+frappe.utils.get_random(5).toLowerCase();class i extends HTMLElement{constructor(){var m,g,v,b,y;super();let n=document.createElement("div");n.innerHTML=frappe.dom.remove_script_and_style(e);let r=document.createElement("link");r.rel="stylesheet",r.href=frappe.assets.bundled_asset("desk.bundle.css");let d=document.createElement("link");d.rel="stylesheet",d.href=frappe.assets.bundled_asset("vue.bundle.css");let h=document.createElement("style");h.textContent=t;let f=document.createElement("script");f.textContent=`
				(function() {
					let cname = ${JSON.stringify(a)};
					let root_element = document.querySelector(cname).shadowRoot;
					${s}
				})();
			`,this.attachShadow({mode:"open"}),(m=this.shadowRoot)==null||m.appendChild(r),(g=this.shadowRoot)==null||g.appendChild(d),(v=this.shadowRoot)==null||v.appendChild(n),(b=this.shadowRoot)==null||b.appendChild(h),(y=this.shadowRoot)==null||y.appendChild(f)}}customElements.get(a)||customElements.define(a,i),l.innerHTML=`<${a}></${a}>`};function C(){frappe.db.get_list("Workflow State",{fields:["name","style"]}).then(l=>{color_map=[],l.forEach(e=>{if(!e.style)return frappe.utils.guess_colour(e.name);let t=e.style,s={Success:"green",Warning:"orange",Danger:"red",Primary:"var(--primary)",Info:"orange",Inverse:"black"};color_map[e.name]=s[t]}),frappe.indicator_color_map=color_map})}C();})();
//# sourceMappingURL=nit_form.bundle.O4HJTHL2.js.map
