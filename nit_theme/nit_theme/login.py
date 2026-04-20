import frappe
from frappe import _
from nit_integration.modules.otp import OTPManager
import json
import requests
from frappe.auth import LoginManager

import base64
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import serialization, hashes


def decrypt_data(encrypted_data):

    # Replace this with your actual RSA private key
    private_key_data = frappe.db.get_single_value(
        "NIT Theme Settings", "rsa_private_key"
    )
    private_key_path = frappe.get_site_path() + private_key_data

    # Load the private key
    with open(private_key_path, "rb") as key_file:
        private_key = serialization.load_pem_private_key(key_file.read(), password=None)

    # Decode the base64-encoded encrypted data
    encrypted_data_bytes = base64.b64decode(encrypted_data)

    # Decrypt using PKCS#1 v1.5 padding
    decrypted_data = private_key.decrypt(
        encrypted_data_bytes,
        padding.PKCS1v15(),  # Use PKCS#1 v1.5 padding for JSEncrypt compatibility
    )

    return decrypted_data.decode("utf-8")


@frappe.whitelist(allow_guest=True)
def login(usr, pwd, otp=None):
    from frappe.utils.password import check_password

    enable_otp = frappe.db.get_single_value(
        "NIT Theme Settings", "enable_login_with_otp"
    )

    app_name = "ULB"

    nit_theme_settings = frappe.get_doc("NIT Theme Settings")
    if (
        nit_theme_settings.enable_login_with_rsa_encryption
        and nit_theme_settings.rsa_public_key
        and nit_theme_settings.rsa_private_key
    ):
        usr = decrypt_data(usr)
        pwd = decrypt_data(pwd)
        if otp:
            otp = decrypt_data(otp)

    if usr == "Administrator":
        frappe_login(app_name, usr, pwd)
        return

    if not enable_otp:
        frappe_login(app_name, usr, pwd)
        return

    if not check_password(usr, pwd):
        return
    mobile_no = frappe.get_cached_value("User", usr, "mobile_no")
    if not mobile_no:
        frappe_login(app_name, usr, pwd)
        return
    if not otp:
        otp_manager = OTPManager(app_name, mobile_no)
        otp = otp_manager.generate_otp()
        frappe.local.response["nit_otp"] = {
            "prompt": "Enter OTP sent to mobile number {}".format(
                mobile_no[:4] + "******" + mobile_no[-3:]
            ),
            "method": "SMS",
            "setup": True,
        }
    else:
        otp_manager = OTPManager(app_name, mobile_no)
        is_valid, message = otp_manager.validate_otp(otp)
        if not is_valid:
            frappe.local.response["invalid_otp"] = True
            frappe.local.response["message"] = message
            return
        else:
            frappe_login(app_name, usr, pwd)


def frappe_login(app_name, usr, pwd):
    try:
        login_manager = LoginManager()
        login_manager.authenticate(usr, pwd)
        login_manager.post_login()
    except Exception:
        frappe.log_error(f"NIT Login API from {app_name}", frappe.get_traceback())
        frappe.throw(_("Invalid login credentials"))
