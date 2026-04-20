let change_back_button = () => {
    let route = frappe.get_route();
    let backNavButton = document.getElementById('navBackButton');
    let home_breadcrumbs = document.getElementById('home-breadcrumbs');

    if (route[0] === 'Workspaces') {
        if (backNavButton) {
            backNavButton.style.display = 'none';
        }
        home_breadcrumbs.style.display = 'none';
    }
    else {
        backNavButton.style.display = 'block';
        home_breadcrumbs.style.display = 'block';
    }
};

// Listen for route changes
frappe.router.on('change', change_back_button);
