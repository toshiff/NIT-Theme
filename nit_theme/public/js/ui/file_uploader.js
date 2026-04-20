frappe.ui.FileUploader = class ExtendedFileUploader extends frappe.ui.FileUploader {
	make_dialog(title) {
		super.make_dialog(title);
		this.dialog.footer.find(".btn-secondary").hide();
	}
};
