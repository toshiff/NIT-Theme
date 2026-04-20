frappe.ready(function () {
	frappe.require("https://www.google.com/recaptcha/api.js?onload=onloadCallback&render=explicit&type=api.js")
	let el = document.querySelector('[id="g-recaptcha"]');
	const siteKey = el.getAttribute("data-sitekey");
	window.onloadCallback = function () {
		captcha = grecaptcha.render(el, {
			'sitekey': siteKey
		});
	}

	frappe.web_form.validate = () => {
		recaptchaResponse = grecaptcha.getResponse(captcha)
		if (!recaptchaResponse) {
			return false;
		}
		grecaptcha.reset();
	}
})
function onRecaptchaSuccess(token) {
	frappe.web_form.set_value('recaptcha_token', token)
}