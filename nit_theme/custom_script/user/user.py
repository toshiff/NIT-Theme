import re
import frappe
from frappe import _

def validate(doc, method):
    validate_mobile_no(doc)

def validate_mobile_no(doc):
    if doc.mobile_no:
        if not (doc.mobile_no.isdigit() and re.match(r"^(?!(\d)\1{9})[6-9]\d{9}$", doc.mobile_no)):
            frappe.throw(_("Invalid mobile number. Please provide a valid 10-digit mobile number."))
        val_mobile_no_unique(doc)

def val_mobile_no_unique(doc):
    if frappe.db.exists(
        "User", 
        {
            "mobile_no": doc.mobile_no,
            "name": ["!=", doc.name],
            "enp_user_type": doc.user_type,
            "enabled": 1
        }
    ):
        frappe.throw(_("Mobile No must be unique"))