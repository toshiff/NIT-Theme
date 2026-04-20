import base64
import hashlib
from Crypto.Cipher import AES
from Crypto.Util.Padding import unpad, pad
from frappe import _
import frappe
from frappe.auth import LoginManager
from datetime import datetime
from frappe.utils import get_site_path
from frappe.auth import HTTPRequest
from pypika.terms import Function
from frappe.core.doctype.user.user import User
from frappe import AuthenticationError

from frappe.query_builder import Table

# Store the original method
original_validate_csrf_token = HTTPRequest.validate_csrf_token

def patched_validate_csrf_token(self):
    """Modified CSRF validation that skips for specific endpoints"""

    request_path = frappe.request.path
    cmd = frappe.form_dict.get('cmd', '')
    # Check if we should skip CSRF validation for this endpoint
    if should_skip_csrf_validation(cmd, request_path):
        return
    
    return original_validate_csrf_token(self)

def should_skip_csrf_validation(cmd, path):
    """Check if current request should skip CSRF validation"""

    if not frappe.request:
        return False

    exempt_paths = [
        '/mpsso',
        '/api/method/nit_theme.nit_theme.mpsso.sso_dashboard_response'
    ]
    exempt_commands = [
        'mpsso',
        'nit_theme.nit_theme.mpsso.sso_dashboard_response'
    ]
    
    # Check path-based exemptions
    if path and path in exempt_paths:
        return True
    
    # Check command-based exemptions
    if cmd and cmd in exempt_commands:
        return True
    
    return False

Auth = Table("__Auth")
Md5 = Function("md5")

def log_sso_activity(title, details, aarn="", username=""):
    try:
        doc = frappe.get_doc({
            "doctype": "SSO Login Details",
            "title": title,
            "details": details,
            "aarn": aarn,
            "username": username
        })
        doc.insert(ignore_permissions=True)
        frappe.db.commit()
    except Exception as e:
        frappe.log_error(f"SSO Logger Error: {str(e)}", "SSO Login Details Logger")


def decrypted_data(appdata, appcode):
    
    # check sso configuration.
    SSO_APPLICATION_CODE = frappe.db.get_single_value("NIT Theme Settings", "sso_application_code")
    SSO_IV_CODE = frappe.db.get_single_value("NIT Theme Settings", "sso_iv_code")
    SSO_KEY_PATH = frappe.db.get_single_value("NIT Theme Settings", "sso_key")
    
    if  not (SSO_APPLICATION_CODE and SSO_IV_CODE and SSO_KEY_PATH):
        return {
            "status": "sso_not_configured"
        }

    if appcode != SSO_APPLICATION_CODE:
        
        return {
            "status": "invalid_application_code"
        }
        
    key_path = frappe.get_site_path() + SSO_KEY_PATH
    with open(key_path, 'rb') as f:
        secret_key = f.read().strip()
    
    key = secret_key[:16].ljust(16, b'\0')
    iv_bytes = SSO_IV_CODE.encode('utf-8')[:16]
    iv = iv_bytes.ljust(16, b'\0')

    encrypted_data = base64.b64decode(appdata.strip())
    
    cipher = AES.new(key, AES.MODE_CBC, iv)
    decrypted = cipher.decrypt(encrypted_data)
    decrypted_str = unpad(decrypted, AES.block_size).decode('utf-8')
    param = decrypted_str.split('|')
    
    return param


def encrypt_aes_cbc_base64(plaintext: str) -> str:
    """
    Encrypts plaintext using AES-CBC and returns a base64-encoded string.

    :param plaintext: The string to encrypt
    :param key: Secret key (string, will be padded/truncated to 16 bytes)
    :param iv: Initialization vector (string, will be padded/truncated to 16 bytes)
    :return: Base64-encoded encrypted string
    """
    # check sso configuration.
    SSO_APPLICATION_CODE = frappe.db.get_single_value("NIT Theme Settings", "sso_application_code")
    SSO_IV_CODE = frappe.db.get_single_value("NIT Theme Settings", "sso_iv_code")
    SSO_KEY_PATH = frappe.db.get_single_value("NIT Theme Settings", "sso_key")
    
    
    if not (SSO_APPLICATION_CODE and SSO_IV_CODE and SSO_KEY_PATH):
        return {
            "status": "sso_not_configured"
        }
    
    key_path = frappe.get_site_path() + SSO_KEY_PATH
    with open(key_path, 'rb') as f:
        secret_key = f.read().strip()

    key_bytes = secret_key[:16].ljust(16, b'\0')
    iv = SSO_IV_CODE.encode('utf-8')[:16]
    iv_bytes = iv.ljust(16, b'\0')
    
    cipher = AES.new(key_bytes, AES.MODE_CBC, iv_bytes)
    padded_data = pad(plaintext.encode('utf-8'), AES.block_size)
    encrypted_bytes = cipher.encrypt(padded_data)
    
    encrypted_base64 = base64.b64encode(encrypted_bytes).decode('utf-8')
    
    return encrypted_base64


@frappe.whitelist(allow_guest=True)
def sso_login_response(**args):
    try:

        app_code = frappe.request.headers.get("App-Code")
        api_key = frappe.request.headers.get("Api-Key")

        # Validate headers
        expected_app_code = frappe.db.get_single_value("NIT Theme Settings", "sso_application_code")
        expected_api_key = frappe.db.get_single_value("NIT Theme Settings", "sso_api_key")

        if not app_code or not api_key or app_code != expected_app_code or api_key != expected_api_key:
            frappe.local.response.update( {
                "res_status_code": 201,
                "res_msg": "Invalid Authorization Header",
                "res_data": "",
                "res_otherdata": ""
            })
            log_sso_activity(
                title="Invalid Authorization Header",
                details=f"Invalid Authorization Header. Error: App-Code: {str(app_code)}, Api-Key: {str(api_key)}",
                aarn="",
                username=""
            )

            return
        # ---- 2. Parse app_data ----
        
        appData = frappe.form_dict.get("AppData")
        
        if not appData:
            frappe.local.response.update( {
                "res_status_code": 202,
                "res_msg": "Invalid login details",
                "res_data": "",
                "res_otherdata": ""
            })

            log_sso_activity(
                title="Invalid login details",
                details=f"Invalid login details. Error: AppData: {str(appData)}",
                aarn="",
                username=""
            )
            return
        try:
            
            data = decrypted_data(appData, app_code)
        
            if isinstance(data, dict) and data["status"] == "sso_not_configured":
                frappe.local.response.update({
                    "res_status_code": 205,
                    "res_msg": "SSO is not Configured",
                    "res_data": "",
                    "res_otherdata": ""
                })
                log_sso_activity(
                    title="SSO is not Configured",
                    details=f"SSO is not Configured. Error: Check MPSSO Settings",
                    aarn="",
                    username=""
                )

                return
            
            uname = data[0].replace('uname=', '')
            pwd = data[1].replace('pwd=', '')
            aarn = data[3].replace('aarn=', '')
            expires_in = data[2].replace('expires_in=', '')
            checksum = data[4].replace('checksum=', '')

            without_checksum = '|'.join(data[:-1])
            recv_exp_date = datetime.strptime(expires_in, "%d-%m-%Y %H:%M:%S")
            current_date = datetime.now()
            calculated_md5 = hashlib.md5(without_checksum.encode()).hexdigest()
            if checksum != calculated_md5:
                frappe.local.response.update( {
                    "res_status_code": 202,
                    "res_msg": "Invalid Checksum",
                    "res_data": "",
                    "res_otherdata": calculated_md5
                })

                log_sso_activity(
                    title="Invalid Checksum",
                    details=f"Invalid Checksum. Error: Calculated Md5: {str(calculated_md5)}, Checksum: {str(checksum)}",
                    aarn="",
                    username=""
                )

                return

            username = uname
            password = pwd
            
        except Exception as e:
            frappe.local.response.update( {
                "res_status_code": 202,
                "res_msg": "Invalid login details",
                "res_data": "",
                "res_otherdata": e
            })

            log_sso_activity(
                title="Invalid login details",
                details=f"Invalid login details. Error: {str(e)}",
                aarn="",
                username=""
            )
            return
        # ---- 3. Check for token expiry (optional logic) ----
        if recv_exp_date:
            from frappe.utils.data import get_datetime
            
            issued_time = get_datetime(recv_exp_date)
            time_diff = (current_date - issued_time).total_seconds()

            if time_diff > 60:  # e.g., 60 seconds timeout
                frappe.local.response.update({
                    "res_status_code": 203,
                    "res_msg": "Request Timeout",
                    "res_data": "",
                    "res_otherdata": ""
                })
                log_sso_activity(
                    title="Request Timeout",
                    details=f"Request Timeout. Error: Issued Time: {str(issued_time)}, Current Date: {str(current_date)}",
                    aarn="",
                    username=uname
                )
                return
        # 

        # ---- 4. Authenticate user ----
        try:
            user = User.find_by_credentials(username, password)
            if not user or not user.is_authenticated:
                raise AuthenticationError("Invalid login details")

            # Fetch User Password
            user_password = (
                frappe.qb.from_(Auth)
                .select(Auth.password)
                .where(
                    (Auth.doctype == "User")
                    & (Auth.name == user.name)
                    & (Auth.fieldname == "password")
                    & (Auth.encrypted == 0)
                )
                .limit(1)
                .run(as_dict=True)
            )

        except frappe.AuthenticationError:
            frappe.local.response['http_status_code'] = 401
            frappe.local.response.update( {
                "res_status_code": 202,
                "res_msg": "Invalid login details",
                "res_data": "",
                "res_otherdata": ""
            })
            log_sso_activity(
                title="Invalid login details",
                details=f"AuthenticationError",
                aarn="",
                username=username
            )
            return

        # ---- 6. Success Response ----

        frappe.local.response.update({
            "res_status_code": 200,
            "res_msg": "Success",
            "res_data": encrypt_aes_cbc_base64(username),
            "res_otherdata": encrypt_aes_cbc_base64(user_password[0].password)
        })
        log_sso_activity(
            title="Login Details Sent",
            details=f"Login Setup Done",
            aarn="",
            username=username
        )
        return

    except Exception as e:
        frappe.local.response['http_status_code'] = 500
        frappe.local.response.update( {
            "res_status_code": 500,
            "res_msg": f"Internal Server Error",
            "res_data": "",
            "res_otherdata": e
        })
        log_sso_activity(
            title="SSO Login Error",
            details=f"SSO Login Error. Error: {str(e)}",
            aarn="",
            username=username
        )
        return
        
def redirect_with_status(code, msg, returnurl, aarn, otherdata=""):
    frappe.local.response.update({
        "res_status_code": code,
        "res_msg": msg,
        "res_data": "",
        "res_otherdata": otherdata
    })

    frappe.local.response["type"] = "redirect"
    frappe.local.response["location"] = f"{returnurl}?msg={msg.replace(' ', '%20')}&statusId={code}&aarn={aarn}"
    return
    
@frappe.whitelist(allow_guest=True)
def sso_dashboard_response():

    try:
        returnurl = frappe.form_dict.get('returnURL')
        appdata = frappe.form_dict.get('appData')
        appcode = frappe.form_dict.get('appCode')
        if not returnurl or not appdata or not appcode:
            raise frappe.ValidationError("Missing required parameters: returnURL, appData, or appCode")
    except Exception as e:
        log_sso_activity(
            title="Initial Param Read Failure",
            details=f"Error while reading params: {str(e)}",
            aarn="",
            username=""
        )
        return redirect_with_status(304, "Invalid Request", returnurl, "", str(e))
    
    try:
        param = decrypted_data(appdata, appcode)
        
        uname = param[0].replace('uname=', '')
        pwd = param[1].replace('pwd=', '')
        rnum = param[2].replace('rnum=', '')
        aarn = param[6].replace('aarn=', '')
        expires_in = param[7].replace('expires_in=', '')
        checksum = param[9].replace('checksum=', '')
        log_sso_activity(
            title="Decryption Detailed",
            details=f"param: {param}\n uname: {uname}\n pwd: {pwd}\n rnum: {rnum}\n aarn: {aarn}\n expires_in: {expires_in}\n checksum: {checksum}",
            aarn="",
            username=""
        )
    except Exception as e:
        log_sso_activity(
            title="Decryption Failed",
            details=f"Decryption Failed. Error: {str(e)}",
            aarn="",
            username=""
        )
        return redirect_with_status(304, "Decryption Failed", returnurl, "", str(e))

    without_checksum = '|'.join(param[:-1])
    calculated_md5 = hashlib.md5(without_checksum.encode()).hexdigest()

    recv_exp_date = datetime.strptime(expires_in, "%d-%m-%Y %H:%M:%S")
    current_date = datetime.now()

    # Get user details
    pwd1 = pwd[5:]
    uname1 = uname[5:]

    try:
        
        users = frappe.db.sql(
            """
            SELECT name FROM `tabUser` WHERE nit_user_type = %s AND (md5(lower(name)) = %s OR md5(lower(username)) = %s)
            """,
            ("ULB", uname1, uname1),
            as_dict=1
        )

        username = users[0].name
        
    except Exception as e:
        log_sso_activity(
            title="User Not Found",
            details=f"User fetch failed for uname: {uname1}. Error: {str(e)}",
            aarn=aarn,
            username=""
        )
        return redirect_with_status(301, "Invalid User Id", returnurl, aarn)

        # Get User's Password
    try:
        user_password = (
            frappe.qb.from_(Auth)
            .select(Auth.password)
            .where(
                (Auth.doctype == "User")
                & (Auth.name == username)
                & (Auth.fieldname == "password")
                & (Auth.encrypted == 0)
            )
            .limit(1)
            .run(as_dict=True)
        )

        stored_pwd = user_password[0].password
        expected_pwd_hash = hashlib.md5((stored_pwd + rnum).encode()).hexdigest()
    except Exception as e:
        log_sso_activity(
            title="Password Not Found",
            details=f"Password Not Found. Error: {str(e)}",
            aarn=aarn,
            username=username
        )
        return redirect_with_status(302, "Password Not Found", returnurl, aarn)

    try:
        if checksum != calculated_md5:
            raise ValueError("304|Invalid Request|" + calculated_md5)

        if current_date >= recv_exp_date:
            raise ValueError("303|Session Expired")

        if pwd1 != expected_pwd_hash:
            raise ValueError("302|Invalid Password")
    except ValueError as ve:
        parts = str(ve).split('|')
        status = int(parts[0])
        msg = parts[1]
        otherdata = parts[2] if len(parts) > 2 else ""
        log_sso_activity(
            title=msg,
            details=f"{msg}: {uname1}. Error: {str(ve)}",
            aarn=aarn,
            username=username
        )
        return redirect_with_status(status, msg, returnurl, aarn, otherdata)

    try:
        frappe.local.login_manager.login_as(username)
        frappe.local.login_manager.post_login()
        frappe.db.commit()
        log_sso_activity(
            title="Login Success",
            details="User logged in successfully via SSO",
            aarn=aarn,
            username=username
        )
        
        frappe.local.response["type"] = "redirect"
        frappe.local.response["location"] = "/app/home"
    except Exception as e:
        
        log_sso_activity(
            title="Invalid Request",
            details=f"Invalid Request. Error: {str(e)}",
            aarn=aarn,
            username=username
        )
        return redirect_with_status(304, "Invalid Request", returnurl, aarn)

        