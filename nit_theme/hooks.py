app_name = "nit_theme"
app_title = "NIT Theme"
app_publisher = "NIT"
app_description = "NIT Theme"
app_email = "tousiff.s@vidarbhainfotech.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/nit_theme/css/nit_theme.css"
# app_include_js = "/assets/nit_theme/js/nit_theme.js"
app_include_js = ["nit_form.bundle.js", "state_dashboard.bundle.js", "components.bundle.js", "/assets/nit_theme/js/custom_route.js", "/assets/nit_theme/js/vue_helpers.js"
                  ,"custom_uploadfile.bundle.js","/assets/nit_theme/js/favicon.bundle.js", "/assets/nit_theme/js/nit_theme_switcher.js?v=1.0.9"]
app_include_css = ["nit_theme.bundle.css", "k_nit_theme.bundle.css", "vue.bundle.css","custom_animation.bundle.css"]


# Use for Desk UI, FileUploader, Dialogs, Attachments
# desk_include_js = [
#     "/assets/nit_theme/js/ui/custom_uploadfile.js"
# ]
# desk_include_css = [
#     "/assets/nit_theme/scss/custom_uploadfile.css"
# ]

# include js, css files in header of web template
# web_include_css = "/assets/nit_theme/css/nit_theme.css"
# web_include_css = "/assets/nit_theme/css/nit_theme.css"
web_include_css = ["nit_web.bundle.css"]
# web_include_js = "/assets/nit_theme/js/nit_theme.js"
web_include_js = "/assets/nit_theme/js/jsencrypt/jsencrypt.min.js"
# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "nit_theme/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}
# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "nit_theme/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "nit_theme.utils.jinja_methods",
# 	"filters": "nit_theme.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "nit_theme.install.before_install"
# after_install = "nit_theme.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "nit_theme.uninstall.before_uninstall"
# after_uninstall = "nit_theme.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "nit_theme.utils.before_app_install"
# after_app_install = "nit_theme.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "nit_theme.utils.before_app_uninstall"
# after_app_uninstall = "nit_theme.utils.after_app_uninstall"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "nit_theme.notifications.get_notification_config"

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# DocType Class
# ---------------
# Override standard doctype classes

# override_doctype_class = {
# 	"ToDo": "custom_app.overrides.CustomToDo"
# }

# override_doctype_class = {"Workspace": "nit_theme.overrides.workspace.CustomWorkspace"}
# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

doc_events = {
    "Issue": {
        "validate": [
            "nit_theme.nit_theme.web_form.nit_issues.nit_issues.validate_recaptcha",
        ],
    },
    "User": {
        "validate": [
            "nit_theme.custom_script.user.user.validate",
        ],
    }
}

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"nit_theme.tasks.all"
# 	],
# 	"daily": [
# 		"nit_theme.tasks.daily"
# 	],
# 	"hourly": [
# 		"nit_theme.tasks.hourly"
# 	],
# 	"weekly": [
# 		"nit_theme.tasks.weekly"
# 	],
# 	"monthly": [
# 		"nit_theme.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "nit_theme.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "nit_theme.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "nit_theme.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["nit_theme.utils.before_request"]
# after_request = ["nit_theme.utils.after_request"]

before_request = ["nit_theme.utils.set_user_cookie"]

# Job Events
# ----------
# before_job = ["nit_theme.utils.before_job"]
# after_job = ["nit_theme.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"nit_theme.auth.validate"
# ]

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

on_login = "nit_theme.after_login.after_login"

# my_custom_app/hooks.py
# base_template = "templates/layout.html"


after_migrate = [
    "nit_theme.setup.after_install",
    "nit_theme.setup.workspace_icon_setup.update_workspace_images",
]

override_whitelisted_methods = {
    "frappe.desk.desktop.get_workspace_sidebar_items": "nit_theme.utils.get_workspace_sidebar_items"
}

fixtures = [
    # {"dt": "Workspace", "filters": {"name": ["in", ["Home", "State Dashboard", "User Manual"]]}},
    {
        "dt": "Custom HTML Block",
        "filters": {
            "name": [
                "in",
                [
                    "Layout Application"
                ],
            ]
        },
    },
    # {
    #     "dt": "Property Setter",
    #     "filters": {
    #         "module": "NIT Theme"
    #     }
    # },
    # {
    #     "dt": "Custom Field",
    #     "filters": {
    #         "module": "NIT Theme"
    #     }
    # },
    #  {"dt": "Role", "filters": {"name": ["in", ["State Dashboard","Division Dashboard", "ULB Dashboard"]]}}
]
