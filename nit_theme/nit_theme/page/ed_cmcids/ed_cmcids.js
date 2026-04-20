frappe.pages['ed_cmcids'].on_page_show = function (wrapper) {
    $(wrapper).empty();

    const page = frappe.ui.make_app_page({
        parent: wrapper,
        title: '',
        single_column: true
    });

    $(wrapper).find('.page-head').hide();

    const container_html = `
        <div class="dashboard-fullscreen" style="height: 100vh; width: 100%; overflow: hidden;">
            <div id="iframe-wrapper" style="height: 100%;"></div>
            <div id="no-dashboard" class="alert alert-warning d-none"
                 style="position: absolute; top: 20px; left: 50%; transform: translateX(-50%); z-index: 10;">
                No Dashboard Data Found
            </div>
        </div>
    `;

    $(container_html).appendTo(page.body);

    const iframeWrapper = $(wrapper).find('#iframe-wrapper');
    const warning = $(wrapper).find('#no-dashboard');

    setTimeout(() => {
        frappe.call({
            method: "nit_theme.api.get_nit_dashboard",
            args: {
                dashboard_name: "CMCIDS-04 - मुख्यमंत्री शहरी अधोसंरचना विकास योजना (चतुर्थ चरण)"
            },
            callback: function (r) {
                if (r.message && r.message.length > 0) {
                    const dashboard = r.message.find(d => d.dashboard_name === "CMCIDS-04 - मुख्यमंत्री शहरी अधोसंरचना विकास योजना (चतुर्थ चरण)");
                    if (dashboard && dashboard.iframe_link) {
                        iframeWrapper.empty();

                        const iframe = $(`
                            <iframe
                                width="100%"
                                height="100%"
                                style="border: none;"
                                allowfullscreen
                                src="${dashboard.iframe_link}">
                            </iframe>
                        `);

                        iframe.appendTo(iframeWrapper);
                    } else {
                        warning.removeClass('d-none');
                    }
                } else {
                    warning.removeClass('d-none');
                }
            }
        });
    }, 300); 
};
