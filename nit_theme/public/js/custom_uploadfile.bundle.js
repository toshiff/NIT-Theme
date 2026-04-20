(function () {
	function hideFileUploadButtons(root = document) {
		const hideTexts = ["Link", "Library"];

		root.querySelectorAll(".file-upload-area .btn-file-upload").forEach((btn) => {
			const text = btn.textContent.trim();

			if (hideTexts.includes(text)) {
				btn.style.display = "none";
			}
		});
	}

	function hideSetAllPrivateButton(root = document) {
		const hideText = ["Set all private"];

		root.querySelectorAll(
			".modal-footer .standard-actions button.btn-modal-secondary"
		).forEach((btn) => {
			const buttonText = btn.textContent.trim();

			if (hideText.includes(buttonText)) {
				btn.style.display = "none";
			}
		});
	}

	// Run once immediately
	hideFileUploadButtons();
	hideSetAllPrivateButton();

	// Observe dynamic DOM changes (dialogs, uploader open)
	const observer = new MutationObserver((mutations) => {
		mutations.forEach((mutation) => {
			mutation.addedNodes.forEach((node) => {
				if (node.nodeType === 1) {
					hideFileUploadButtons(node);
					hideSetAllPrivateButton(node);
				}
			});
		});
	});

	observer.observe(document.body, {
		childList: true,
		subtree: true,
	});
})();
