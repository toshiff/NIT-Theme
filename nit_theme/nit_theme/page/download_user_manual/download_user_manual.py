import frappe
from frappe import _

@frappe.whitelist()
def get_pdfs(module_name: str):
    """Return list of PDFs for a module"""
    files = frappe.get_all(
        "User Manual Upload",
        filters={"module_name": module_name},
        fields=["upload_user_manual", "document_name"]
    )
    return files


@frappe.whitelist()
def get_modules():
    """Return list of all distinct modules"""
    all_modules = frappe.get_all(
        "User Manual Upload",
        fields=["module_name"],
        distinct=True
    )
    return all_modules


@frappe.whitelist(allow_guest=True)
def download_user_manual(file_url: str):
    """Return the PDF file as base64 encoded attachment"""
    file_doc = frappe.get_doc("File", {"file_url": file_url})
    if not file_doc:
        frappe.throw(_("File not found"))

    file_path = file_doc.get_full_path()
    with open(file_path, "rb") as f:
        data = f.read()

    import base64
    return {
        "file_name": file_doc.file_name,
        "file_data": base64.b64encode(data).decode("utf-8")
    }

