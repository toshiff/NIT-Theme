import frappe

CUSTOM_FIELDS = {
    "Workspace": [
        {
            "fieldname": "workspace_icon",
            "label": "Workspace Icon",
            "fieldtype": "Attach",
            "insert_after": "title",
        }
    ],
    "Workspace Link": [
        {
            "fieldname": "card_icon",
            "label": "Card Icon",
            "fieldtype": "Data",
            "insert_after": "icon",
        },
        {
            "fieldname": "title_color",
            "label": "Title Color",
            "fieldtype": "Color",
            "insert_after": "card_icon",
        },
        {
            "fieldname": "doctype_view",
            "label": "DocType View",
            "fieldtype": "Select",
            "options": "\nNew\nList",
            "insert_after": "report_ref_doctype",
            "depends_on": 'eval:doc.link_type =="DocType"',
        },
        {
            "fieldname": "restrict_on_lok_adalat",
            "label": "Restrict on Lok Adalat",
            "fieldtype": "Check",
            "insert_after": "onboard",
        },
    ],
    "Issue": [
        {
            "fieldname": "recaptcha_token",
            "label": "Recaptcha Token",
            "fieldtype": "Text",
            "insert_after": "email_account",
            "read_only": 1,
            "hidden": 1,
        },
        {
            "fieldname": "issue_with",
            "label": "Issue With",
            "fieldtype": "Select",
            "insert_after": "issue_type",
            "options": "\nProperty Tax\nWater Tax\nRental\nGarbage Collection\nWebsite\nMobile Application",
        },
        {
            "fieldname": "ticket_raised_by",
            "label": "Ticket Raised By",
            "fieldtype": "Select",
            "insert_after": "issue_with",
            "options": "\nSelf or Telephonic\nEmail \nWeb Form",
        },
        {
            "fieldname": "contact_name",
            "label": "Name",
            "fieldtype": "Data",
            "insert_after": "customer",
        },
        {
            "fieldname": "phone_number",
            "label": "Phone Number",
            "fieldtype": "Phone",
            "insert_after": "contact_name",
        },
    ],
}


def delete_custom_fields(custom_fields):
    for doctypes, fields in custom_fields.items():
        if isinstance(fields, dict):
            # only one field
            fields = [fields]

        if isinstance(doctypes, str):
            # only one doctype
            doctypes = (doctypes,)

        for doctype in doctypes:
            frappe.db.delete(
                "Custom Field",
                {
                    "fieldname": ("in", [field["fieldname"] for field in fields]),
                    "dt": doctype,
                },
            )

            frappe.clear_cache(doctype=doctype)
