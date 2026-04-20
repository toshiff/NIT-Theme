frappe.ui.form.Form = class CustomENPForm extends frappe.ui.form.Form {

    trigger_onload() {
        super.trigger_onload();
        this.setup_bottom_actions();
        // frm.page.clear_indicator();
    }

    onload_post_render() {
        super.onload_post_render()
        if (this.is_new()) {
            this.page.clear_indicator()
        }
        this.updatePlaceholders();
        // this.updateLabelWithIcon()
    }

    setup_bottom_actions() {
        $(".bottom-action-card").remove();
        let bottom_actions = $('<div>', { class: 'flex col page-actions justify-content-end bottom-action-card standard-actions' });
        if (this.layout.tabs.length && this.doc.__islocal == 1) {
            let me = this
            this.nextButton = $('<button/>', {
                text: 'Save & Next',
                class: 'btn btn-primary primary-action mr-4',
                click: function () {
                    me.save_and_next()
                }
            });
            bottom_actions.append(this.nextButton);
            this.page.btn_primary.hide()
        }
        bottom_actions.append(this.page.custom_actions)
        bottom_actions.append(this.page.btn_primary)
        bottom_actions.append(this.page.btn_secondary)
        // this.layout.wrapper.append(bottom_actions);
        this.layout.wrapper.find(".form-page").append(bottom_actions);
    }

    save_and_next() {
        let next_tab = $(this.active_tab_map[this.docname].tab_link[0]).next('.nav-item.show')
        if (this.validate_current_tab_fields()) {
            if (next_tab.length && next_tab[0].children.length) {
                $(next_tab[0].children[0]).click()
            } else {
                this.save();
            }
        }
    }

    toggle_next_button(tab) {
        let current_tab = this.get_active_tab().label;
        let visible_tabs = this.layout.tabs.filter(tab_item => !tab_item.hidden);
        if (visible_tabs.length > 0 && visible_tabs[visible_tabs.length - 1].label == current_tab) {
            this.page.btn_primary.show()
            this.nextButton && this.nextButton.hide();
        } else {
            this.page.btn_primary.hide()
            this.nextButton && this.nextButton.show();
        }
    }

    set_active_tab(tab) {
        super.set_active_tab(tab)
        this.toggle_next_button(tab)
    }


    validate_current_tab_fields() {
        let current_tab_label = $(this.layout.tab_link_container.find('.nav-link.active')).text().trim();
        var allFieldsValid = true;
        let missingFields = [];

        $.each(this.fields_dict, function (fieldname, field) {
            if (field.tab && field.tab.label == current_tab_label) {
                if (field.df.reqd && field.df.hidden == 0 && !this.doc[fieldname]) {
                    allFieldsValid = false;
                    missingFields.push(field.df.label);
                }

                if ((field.df.fieldtype == "Table" || field.df.fieldtype == "Table MultiSelect") && field.df.reqd && field.df.hidden == 0) {
                    let child_table_data = this.doc[fieldname] || [];

                    if (child_table_data.length === 0) {
                        allFieldsValid = false;
                        missingFields.push(field.df.label);
                    } else {
                        // Loop through child table rows and validate required fields
                        child_table_data.forEach((row, idx) => {
                            frappe.meta.get_docfields(field.df.options).forEach(df => {
                                if (df.reqd && !row[df.fieldname]) {
                                    allFieldsValid = false;
                                    missingFields.push(`${field.df.label} (Row ${idx + 1}): ${df.label}`);
                                }
                            });
                        });
                    }
                }
            }
        });

        if (allFieldsValid) {
            return true;
        } else {
            frappe.msgprint({
                title: __('Validation Error'),
                indicator: 'red',
                message: `Please fill all mandatory fields before proceeding: ${missingFields.join(', ')}`
            });
            return false;
        }
    }


    // validate_current_tab_fields() {
    //     let current_tab_label = $(this.layout.tab_link_container.find('.nav-link.active')).text().trim();
    //     var allFieldsValid = true;
    //     let missingFields = []
    //     $.each(this.fields_dict, function (fieldname, field) {
    //         // console.log(field.df.reqd)
    //         // if (field.df.reqd && !this.doc[fieldname]) { // Check only fields in the current tab
    //         //     allFieldsValid = false;
    //         //     missingFields.insert(field.df.label)
    //         // }
    //     });
    //     if (allFieldsValid) {
    //         return true
    //     } else {
    //         frappe.msgprint({
    //             title: __('Validation Error'),
    //             indicator: 'red',
    //             message: `Please fill all mandatory fields before proceeding: ${missingFields.join(', ')}`
    //         });
    //     }
    // }

    // Your custom function to update labels with icons
    // updateLabelWithIcon() {
    //     // Select all label elements with the class 'control-label' or 'control-label reqd'
    //     const labelElements = document.querySelectorAll('label.control-label, label.control-label.reqd');
    //     // Loop through each label element
    //     labelElements.forEach(labelElement => {
    //         // Ensure the label doesn't already have an icon to avoid duplicates
    //         if (!labelElement.querySelector('.custom-label-wrapper')) {
    //             // Skip if the label is inside a parent element with 'data-fieldtype="Button"'
    //             const parentElement = labelElement.closest('[data-fieldtype="Button"]');
    //             if (!parentElement) {
    //                 // Find the closest '.control-input-wrapper' and then the '.help-box' within it
    //                 const controlInputWrapper = labelElement.closest('.form-group')?.querySelector('.control-input-wrapper');
    //                 const helpBox = controlInputWrapper?.querySelector('.help-box.small.text-muted');
    //                 const tooltipText = helpBox ? helpBox.textContent.trim() : '';
    //                 // Preserve the existing class of the label
    //                 const labelClasses = Array.from(labelElement.classList).join(' ');
    //                 // Create a new container to hold the label and icon
    //                 const container = document.createElement('div');
    //                 container.classList.add('custom-label-container');
    //                 // Create a copy of the label's content and append it to the container
    //                 const labelContent = labelElement.innerHTML.trim();
    //                 labelElement.innerHTML = ''; // Clear the original label content

    //                 // Add the icon and tooltip only if tooltipText is not empty
    //                 container.innerHTML = `
    //                 <span class="${labelClasses}">
    //                     ${labelContent}
    //                 </span>
    //                 ${tooltipText ? `
    //                     <span class="custom-label-wrapper">
    //                         <img src="/assets/nit_theme/images/Group1000005817.svg" class="tooltip-icon" alt="Icon"/>
    //                         <span class="tooltiptext">${tooltipText}</span>
    //                     </span>
    //                 ` : ''}
    //             `;
    //                 // Ensure that the label element is still part of its parent node before replacing it
    //                 if (labelElement.parentNode) {
    //                     labelElement.parentNode.replaceChild(container, labelElement);
    //                 }
    //             }
    //         }
    //     });
    // }

    //Run the update function after fully loaded set place holder in fields
    updatePlaceholders() {
        document.querySelectorAll('.input-with-feedback').forEach((input) => {
            const fieldType = input.getAttribute('data-fieldtype');
            const parentDiv = input.closest('.frappe-control');
            const label = parentDiv.querySelector('label.control-label');
            const labelText = label ? label.textContent.trim() : 'Field';

            if (fieldType === 'Link') {
                input.setAttribute('placeholder', 'Select ' + labelText);
            } else if (['Data', 'Phone', 'Float', 'Integer', 'Small Text', 'Currency'].includes(fieldType)) {
                input.setAttribute('placeholder', 'Enter ' + labelText);
            } else if (fieldType === 'Date') {
                input.setAttribute('placeholder', 'Select Date');
            } else if (fieldType === 'Table MultiSelect' || fieldType === 'Autocomplete') {
                input.setAttribute('placeholder', 'Select ' + labelText);
            }
        });

    }

}