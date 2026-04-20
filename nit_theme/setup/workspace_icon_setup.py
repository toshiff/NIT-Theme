import frappe


@frappe.whitelist()
def update_workspace_images():
    data = [
        {
            "Sr": 1,
            "ID": "Property Tax",
            "SVG": "/assets/nit_theme/images/property_icon.svg",
        },
    ]
    for row in data:
        if row.get("ID") and row.get("SVG"):
            if frappe.db.exists("Workspace", row.get("ID")):
                frappe.db.sql(
                    """update `tabWorkspace` set workspace_icon=%s where name=%s""",
                    (row.get("SVG"), row.get("ID")),
                )
