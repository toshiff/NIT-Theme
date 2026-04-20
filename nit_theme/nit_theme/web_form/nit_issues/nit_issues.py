import frappe
import requests


def get_context(context):
    # do your magic here
    pass


def validate_recaptcha(doc, method):
    if not doc.is_new() or not doc.via_customer_portal:
        return

    nit_theme_settings = frappe.get_doc("NIT Theme Settings")
    secret_key = nit_theme_settings.get_password("google_captcha_secret_key")
    recaptcha_response = doc.recaptcha_token
    verify_url = "https://www.google.com/recaptcha/api/siteverify"
    data = {"secret": secret_key, "response": recaptcha_response}
    response = requests.post(verify_url, data=data)
    result = response.json()
    if not result.get("success"):
        frappe.throw("reCAPTCHA validation failed.")
    doc.recaptcha_token = ""
    doc.ticket_raised_by = "Web Form"
