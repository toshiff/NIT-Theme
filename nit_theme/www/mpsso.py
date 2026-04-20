# import frappe
# from frappe import _
# from nit_theme.nit_theme.mpsso import sso_dashboard_response, log_sso_activity, redirect_with_status

# no_cache = True

# def get_context(context):
#     try:
        
#         returnurl = frappe.form_dict.get('returnURL')
#         appdata = frappe.form_dict.get('appData')
#         appcode = frappe.form_dict.get('appCode')

#     except Exception as e:
#         log_sso_activity(
#             title="Initial Param Read Failure",
#             details=f"Error while reading params: {str(e)}",
#             aarn="",
#             username=""
#         )
#         redirect_url = redirect_with_status(304, "Invalid Request", returnurl if returnurl else "/login", "", str(e))
#         context.redirect_url = redirect_url
#         return

#     try:
#         response = sso_dashboard_response(returnurl, appdata, appcode)
#         redirect_url = f"{response.get('url')}" if response.get('url') else f"{frappe.get_conf().get('site_url')}login"
#         context.redirect_url = redirect_url
#         return
#     except Exception as e:
#         context.redirect_url = redirect_with_status(304, "Invalid Request", returnurl if returnurl else "/login", "", str(e))
#         context.login_status = "failed"
#         context.error_message = str(e)
#         return
