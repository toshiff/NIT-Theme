(function () {
	const setFavicon = () => {
		const url = "/assets/nit_theme/images/NIT/deskfavicon.png";

		// Remove existing favicon links
		document
			.querySelectorAll("link[rel='icon'], link[rel='shortcut icon']")
			.forEach((el) => el.remove());

		// Add new favicon
		const link = document.createElement("link");
		link.rel = "icon";
		link.href = url;
		document.head.appendChild(link);

		console.log("Favicon set:", url);
	};

	// Run immediately
	setFavicon();

	// Run again after Desk loads
	document.addEventListener("DOMContentLoaded", setFavicon);

	// Run after route changes
	if (window.frappe?.router) {
		frappe.router.on("change", setFavicon);
	}
})();
