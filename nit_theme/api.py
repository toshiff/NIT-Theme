import frappe
from bs4 import BeautifulSoup
from frappe import _
from frappe.utils import cstr
import requests

def gen_response(status, message, data=[]):
    frappe.response["status_code"] = status
    if status == 500:
        frappe.response["message"] = BeautifulSoup(str(message)).get_text()
    else:
        frappe.response["message"] = message
    frappe.response["data"] = data


def exception_handler(e):
    frappe.log_error(title="NIT Theme API Error", message=frappe.get_traceback())
    if hasattr(e, "http_status_code"):
        return gen_response(e.http_status_code, cstr(e))
    else:
        return gen_response(500, cstr(e))


@frappe.whitelist()
def get_favorites():
    try:
        if frappe.db.exists("User Favorite Links", frappe.session.user):
            doc = frappe.get_doc("User Favorite Links", frappe.session.user)
            if not len(doc.favorite_links):
                return {
                    "favorite_links": [
                        {
                            "link_name": "Property Cash Desk",
                            "link": "/app/cash-desk-search",
                        },
                        {
                            "link_name": "Property Register",
                            "link": "/app/property-register",
                        },
                    ]
                }
            return doc
        else:
            return {
                "favorite_links": [
                    {
                        "link_name": "Property Cash Desk",
                        "link": "/app/cash-desk-search",
                    },
                    {
                        "link_name": "Property Register",
                        "link": "/app/property-register",
                    },
                ]
            }
    except Exception as e:
        return exception_handler(e)


@frappe.whitelist()
def set_favorite_link(link_name, link):
    try:
        if frappe.db.exists("User Favorite Links", frappe.session.user):
            doc = frappe.get_doc("User Favorite Links", frappe.session.user)
            doc.append("favorite_links", {"link_name": link_name, "link": link})
            doc.save(ignore_permissions=True)
            return doc
        else:
            doc = frappe.new_doc("User Favorite Links")
            doc.user = frappe.session.user
            doc.append("favorite_links", {"link_name": link_name, "link": link})
            doc.save(ignore_permissions=True)
    except Exception as e:
        return exception_handler(e)


@frappe.whitelist()
def delete_link(link):
    try:
        doc = frappe.get_doc("User Favorite Link Details", link)
        doc.delete(ignore_permissions=True)
    except Exception as e:
        return exception_handler(e)


@frappe.whitelist()
def get_dashboard():
    try:

        dashboard_list = frappe.get_all(
            "Dashboard Sync Data", fields="*", order_by="position ASC"
        )

        return dashboard_list
    except Exception as e:
        return exception_handler(e)
@frappe.whitelist()
def get_lumenore_jwt(email, client_id, client_secret, jwt_link):
    try:
        url = jwt_link
        headers = {'Content-Type': 'application/json'}
        data = {
            "data": {
                "email": email,
                "clientId": client_id,
                "clientSecret": client_secret
            }
        }
        response = requests.post(url, json=data, headers=headers)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        frappe.log_error(f"JWT Fetch Error: {str(e)}")
        return frappe.throw(_("Unable to generate JWT token"))

    
@frappe.whitelist()
def generate_lumenore_session(jwt, client_id, return_to_url, session_link):
    try:
        session_url = session_link
        headers = {'Content-Type': 'application/x-www-form-urlencoded'}
        payload = {
            "jwt": jwt,
            "clientId": client_id,
            "return_to": return_to_url
        }
        response = requests.post(session_url, data=payload, headers=headers)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as e:
        frappe.log_error(f"Session Error: {str(e)}")
        frappe.throw(_("Access denied: You are not authorized to view the NIT dashboard"))
@frappe.whitelist()
def get_nit_dashboard(**kwargs):

    try:
        dashboard=kwargs.get("dashboard_name",None)
        dashboard_names = frappe.get_all(
            "NIT State Dashboard Data",
            filters={"dashboard_name": dashboard},
            fields=["name"],
            order_by="position ASC"
        )

        final_data = []
        for entry in dashboard_names:
            doc = frappe.get_doc("NIT State Dashboard Data", entry.name)

            # Get credentials securely
            client_id = doc.get_password("client_id")
            secret_id = doc.get_password("secret_id")

            # Get JWT token
            jwt_token = str(get_lumenore_jwt(
                frappe.session.user,
                client_id,
                secret_id,
                doc.generate_token_link
            ).get("data"))

            # Generate session URL
            session_url = generate_lumenore_session(
                jwt=jwt_token,
                client_id=client_id,
                return_to_url="",
                session_link=doc.generate_user_session
            )

            # Build response object
            item_data = {
                "dashboard_name": doc.dashboard_name,
                "iframe_link": doc.iframe_link + session_url
            }

            final_data.append(item_data)
        if not final_data:  
             frappe.throw(_("No data found for the {0} dashboard").format(dashboard))
        return final_data

    except Exception as e:
        return exception_handler(e)


@frappe.whitelist()
def get_nit_maintenance_mode():
    try:
        if frappe.db.exists("NIT Maintenance Mode", "NIT Maintenance Mode"):
            doc = frappe.get_doc("NIT Maintenance Mode", "NIT Maintenance Mode")
            if frappe.session.user == "Administrator":
                return {
                    "enable_maintenance_mode": 0,
                }
            elif doc.user_role_allowed in frappe.get_roles(frappe.session.user):
                return {
                    "enable_maintenance_mode": 0,
                }
            else:
                return {
                    "enable_maintenance_mode": doc.enable_maintenance_mode,
                }
    except Exception as e:
        return exception_handler(e)


@frappe.whitelist()
def get_lok_adalat_message():
    pass
#     try:
#         message_for_restricted_field = frappe.get_value(
#             "nit Theme Settings",
#             "nit Theme Settings",
#             "message_for_restricted_field",
#         )
#         return {
#             "message_for_restricted_field": message_for_restricted_field,
#         }
#     except Exception as e:
#         return exception_handler(e)
