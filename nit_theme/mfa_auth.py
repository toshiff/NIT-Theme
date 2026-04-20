from frappe import _
import frappe
import json
import requests
from frappe.auth import LoginManager
from frappe.auth import get_login_attempt_tracker
from frappe.core.doctype.user.user import User
from nit_integration.modules.otp import OTPManager

def cache_mfa_data(user, pwd, tmp_id):
    """Cache and set for data."""
    
    frappe.cache.set_value(tmp_id + "_pwd", pwd, expires_in_sec=10*60)
    frappe.cache.set_value(tmp_id + "_usr", user, expires_in_sec=10*60)
    frappe.local.response["tmp_id"] = tmp_id

def user_logged_in(usr, pwd):
    try:
        
        login_manager = LoginManager()
        login_manager.authenticate(usr, pwd)
        login_manager.post_login()
    except Exception as e:
        login_manager.fail(_("Invalid login credentials"))

def send_otp_sms(mobile):

    otp_manager = OTPManager("Login", mobile)
    otp = otp_manager.generate_otp()
    return _("OTP sent successfully: {0}".format(otp))

@frappe.whitelist(allow_guest=True)
def verify_otp_sms():
    login_manager = LoginManager()
    tmp_id = frappe.form_dict.get("tmp_id")
    otp = frappe.form_dict.get("otp")
    user = frappe.safe_decode(frappe.cache.get_value(tmp_id + "_usr"))
    pwd = frappe.safe_decode(frappe.cache.get_value(tmp_id + "_pwd"))
    phone = frappe.safe_decode(frappe.cache.get_value(tmp_id + "_phone"))
    
    otp_manager = OTPManager("Login", phone)
    is_valid, message = otp_manager.validate_otp(otp)
    
    if is_valid and user and pwd:
        return user_logged_in(user, pwd)
    else:
        login_manager.fail(_("Incorrect Verification code"))
   

@frappe.whitelist(allow_guest=True)
def user_authenticate(usr, pwd):
    try:
        login_manager = LoginManager()

        if not (usr and pwd):
            login_manager.fail(_("Incomplete login details"), user=user)

        user = User.find_by_credentials(usr, pwd)
        user_tracker = get_login_attempt_tracker(user.name)
        ip_tracker = get_login_attempt_tracker(frappe.local.request_ip)

        if user.is_authenticated:
            user_tracker and user_tracker.add_success_attempt()
            ip_tracker and ip_tracker.add_success_attempt()
            otp_based_login = frappe.db.get_single_value("nit Theme Settings", "otp_based_login")

            if otp_based_login:
                tmp_id = frappe.generate_hash(length=8)
                cache_mfa_data(usr, pwd, tmp_id)
                phone = frappe.db.get_value("User", usr, ["phone", "mobile_no"], as_dict=1)
                phone = phone.get("mobile_no") or phone.get("phone")

                """Process sms method for mfa."""
                if phone:
                    frappe.cache.set_value(tmp_id + "_phone", phone, expires_in_sec=10*60)
                    return send_otp_sms(phone), phone
                    
            else:
                return user_logged_in(usr, pwd)

        elif not (user.name == "Administrator" or user.enabled):
            user_tracker and user_tracker.add_failure_attempt()
            ip_tracker and ip_tracker.add_failure_attempt()
            login_manager.fail("User disabled or missing", user=user.name)
        else:
            user_tracker and user_tracker.add_failure_attempt()
            ip_tracker and ip_tracker.add_failure_attempt()
            login_manager.fail("Invalid login credentials", user = usr)

    except Exception as e:
        login_manager.fail("Invalid Login Credentials")

@frappe.whitelist(allow_guest = True)
def resend_otp(tmp_id):
    tmp_id = frappe.form_dict.get("tmp_id")
    user = frappe.safe_decode(frappe.cache.get_value(tmp_id + "_usr"))
    pwd = frappe.safe_decode(frappe.cache.get_value(tmp_id + "_pwd"))
    if (user and pwd):
        return user_authenticate(user, pwd)
    
    return _("Incomplete login details")