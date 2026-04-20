/* let change_icons_after_submit = () => {
    let route = frappe.get_route();
    if (route[0] === 'Form') {
        setTimeout(() => {
            cur_frm.$wrapper.find('div[data-original-title="Edit"]').each((index, value) => {
                // Use inline styles to enforce width and height
                $(value).children('a')[0].innerHTML = `<img src="/assets/enp_theme/images/eye-regular.svg" alt="Edit" style="width: 16px; height: 16px;" class="icon" />`;
            });
        }, 1000);
    }
};

frappe.router.on('change', change_icons_after_submit)
 */