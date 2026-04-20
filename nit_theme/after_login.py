import frappe
from frappe.utils.data import now


def after_login(login_manager):
    if frappe.local.form_dict.get("cmd") == "login":
        doc = frappe.new_doc("User Login Log")
        doc.user = login_manager.user
        # doc.latitude = frappe.local.form_dict.get("latitude")
        # doc.longitude = frappe.local.form_dict.get("longitude")
        doc.login_datetime = now()
        doc.ip_address = frappe.local.request_ip
        doc.insert(ignore_permissions=True)
