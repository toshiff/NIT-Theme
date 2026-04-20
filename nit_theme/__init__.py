__version__ = "0.0.1"
from nit_theme.nit_theme.mpsso import patched_validate_csrf_token
from frappe.auth import HTTPRequest

HTTPRequest.validate_csrf_token = patched_validate_csrf_token