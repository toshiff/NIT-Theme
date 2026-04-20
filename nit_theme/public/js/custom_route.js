
function redirect_from_home() {
  const route = frappe.get_route_str().toLowerCase();
  const redirects = {
    "user-profile": "mobile-update-requests",
  };

  const target = redirects[route];
  if (!target) return;

  frappe.set_route(target);
}

frappe.after_ajax(() => {
  redirect_from_home();
  frappe.router.on("change", redirect_from_home);
});