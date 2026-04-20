frappe.provide('frappe.d2d_commonPage');

frappe.d2d_commonPage = 
{
    store_data(data) {
        frappe.d2d_commonPage.data = data; 
    },
    
    get_data() {
        return frappe.d2d_commonPage.data; 
    },

    filters_load(page,filters) 
    {
        page.start = 0;
        page.clear_actions();
        page.clear_menu();
        page.clear_custom_actions();
        $(`<h4 class="form-section-heading"><b>Search Criteria</b></h4>`).appendTo(page.body);
        $(page.body).css({
            "background-color": "white",
            "padding": "20px",
            "border-radius": "10px"
        });
        const filter_group = $('<div class="row" style="margin-bottom: 20px;"></div>').appendTo(page.body);
        
        filters.forEach((filter) => {
            const field_wrapper = $('<div class="col-md-2" style="padding-right: 15px;"></div>').appendTo(filter_group);
            
            const field = frappe.ui.form.make_control({
                df: filter,
                parent: field_wrapper,
                render_input: true,
            });
            field.refresh();
            page[filter.fieldname] = field;
        });
        const button_group = $(`
			<div class="form-group row">
				<div class="col-sm-12 text-right mt-3" style="height:30px">
					<button class="btn btn-outline-danger border border-danger clear-btn btn-md px-5 mr-2 py-2 font-size: 12px;" id="clear_btn">Clear</button>
					<button class="btn btn-primary search-btn btn-md px-5 py-2 font-size: 12px;" id="search_btn">Search</button>
				</div>
			</div>
		`).appendTo(page.body);
        
		$('#clear_btn').on('click', function () {
			page.body.find('.result-container').remove();
			filters.forEach(filter => {
				page[filter.fieldname].set_value('');
			});
		});
        return button_group
    },

    get_filter_values(page,filters){
        
        const filter_values = {};
        let missing_fields = [];
                
        filters.forEach((filter) => {
            
            const value = page[filter.fieldname]?.get_value();
            
            if (value) {
                filter_values[filter.fieldname] = value; 
            } else if (filter.reqd) {
                missing_fields.push(filter.label || filter.fieldname);
            }
        })
        
        if (missing_fields.length > 0) {
            frappe.msgprint({
                title: __('Missing Required Fields'),
                indicator: 'red',
                message: __(`Please fill the following required fields: <ul>${missing_fields.map(f => `<li>${f}</li>`).join('')}</ul>`),
            });
            return null; // Return null or handle as needed
        }

        return filter_values

    },

    fetch_data(page, filters, method) {
        try {
            return new Promise((resolve, reject) => {
                frappe.call({
                    method: method,
                    args: {
                        filters: filters
                    },
                    freeze:true,
                    freeze_message: "Searching ...",
                    async: true,
                    callback: function (r) {
                        if (r.message) {    
                            resolve(r.message);
                        } 
                    },
                    error: function (err) {
                        reject(err);
                    }
                });
            }) 
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    },

    render_table(page,table_title){
        $(page.body).find('.transaction-table').remove();
        let html = `<div class="transaction-table" style="margin-bottom: 50px;">
        <div class="total-collection">
        <h2 class="collection-header">${table_title}</h2>  
        <div class="button-container">
            <button class="downloadExcel btn btn-sm btn-primary" style="margin-right: 10px;"><i class="fa fa-file-excel-o" aria-hidden="true"></i> Excel</button>
            <button class="downloadPDF btn btn-sm btn-primary"><i class="fa fa-file-pdf-o" aria-hidden="true"></i> PDF</button>
        </div>
        <div class="total-section"> </div>
        </div>
        </div>` 
        const table_container = $(html).appendTo(page.body);
        const css = frappe.d2d_commonPage.get_table_css()
        
        $("<style>").prop("type", "text/css").html(css).appendTo(table_container);
        // $(table_container).css({})
        return table_container
    },

    downloadFunctionality(report_tile,data){
        console.log("downloadFunctionality called");
        
        $('.downloadExcel').on('click', function () {
            if (data.data.length>0) {							
                frappe.d2d_commonPage.generateExcel(data,report_tile);    
            }else{
                frappe.throw("No Record to download");
            } 
        });
        $('.downloadPDF').on('click', function () {
            // let data = frappe.d2d_commonPage.get_data();
            // data = data[1]
            if (data.data.length > 0) {
                const html_content = frappe.d2d_commonPage.generatePdfHtml(data,report_tile);
                frappe.d2d_commonPage.render_pdf(html_content, { report_name: report_tile });
                
            } else {
                frappe.throw("No Record to download")
            }
        });
    },

    get_table_css(){
        return `
                .total-collection {
                margin-bottom: 30px;
            }

            .collection-header {
                color: #0066cc;
                margin-bottom: 15px;
                font-size: 18px;
            }

            .collection-grid {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 15px;
                margin-bottom: 30px;
            }

            .collection-input {
                padding: 8px 12px;
                border: 1px solid #ddd;
                border-radius: 4px;
                width: 100%;
                font-size: 14px;
            }

            .total-section {
                margin-top: 20px;
            }

            .button-container {
                display: flex;
                justify-content: flex-end;
                gap: 10px;
                margin-bottom: 15px;
            }

            .download-btn {
                padding: 6px 12px;
                border-radius: 4px;
                border: 1px solid #ddd;
                background-color: #fff;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .download-btn img {
                width: 16px;
                height: 16px;
            }

            .view-btn {
                color: #0066cc;
                cursor: pointer;
            }

            .search-icon {
                color: #0066cc;
                text-align: center;
            }
            
            .styled-table {
                width: 100%;
                border-collapse: collapse;
                max-height: 400px; /* Set your desired height limit */
                overflow-x: auto;
                overflow-y: auto; /* Enable vertical scrolling */
                border: 1px solid #ccc; /* Optional: Add a border for clarity */
            }

            .styled-table th, .styled-table td {
                padding: 10px;
                border-bottom: 1px solid #e2e2e2;
                color: #333;
                text-align: center;
                white-space: nowrap;
            }
            .styled-table thead tr {
                position: sticky; /* Keep headers sticky */
                top: 0; /* Sticky headers remain at the top */
                z-index: 2; /* Ensure headers are above table rows */
            }

            .styled-table th {
                background-color: #f0f8ff;
                font-weight: bold;
            }

            .styled-table tbody tr:hover {
                background-color: #f9f9f9;
            }

            .styled-table tbody tr:last-child td {
                border-bottom: none;
            }.cash-total-section {
  max-height: 400px; /* Limit vertical height */
  border: 1px solid #ddd; /* Optional: Add border for clarity */
}
`
    },

    generateExcel(data,report_tile) {
        let workbook = `<?xml version="1.0" encoding="UTF-8"?>
            <Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" 
                    xmlns:o="urn:schemas-microsoft-com:office:office" 
                    xmlns:x="urn:schemas-microsoft-com:office:excel" 
                    xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
            <Worksheet ss:Name="Transactions">
                <Table>
                <Row>
        `;
        let columnMaxLengths = data.columns.map(column => column.length);
        
        data.columns.forEach(column =>{
            workbook += `<Cell><Data ss:Type="String">${column || ''}</Data></Cell>`
        });
        workbook += `</Row>`
        let n = data.data.length;
         
        for (let i = 0; i < n ; i++) {
            
            let transaction = data.data[i];
            workbook += `<Row>`;
            
            Object.keys(transaction).forEach(key => {
                
                if (key === '_index') return; 
        
                const value = transaction[key] || '';  // Get the value or an empty string if undefined
                const cellType = typeof value === 'number' ? 'Number' : 'String'; // Determine cell type based on value type
                workbook += `<Cell><Data ss:Type="${cellType}">${value}</Data></Cell>`;
            });
            
            workbook += `</Row>`;
        }
        workbook += `
            </Table>
        </Worksheet>
        </Workbook>`;
    
        const blob = new Blob([workbook], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = report_tile+'.xls';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },

    generatePdfHtml(transactions,report_tile) {
        console.log("generating PDF");
        let html = `
        <style>
            body {
                font-family: Arial, sans-serif;
            }
            h1 {
                text-align: center;
                font-size: 24px;
                margin-bottom: 10px;
                color: #333;
            }
            #header {
                margin-bottom: 20px;
                display: flex;
                justify-content: space-between;
                font-size: 14px;
                color: #555;
            }
            .table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
            }
            .table th, .table td {
                border: 1px solid #ccc;
                text-align: center;
                padding: 10px;
                font-size: 12px;
            }
            .table th {
                background-color: #f2f2f2;
                font-weight: bold;
                color: #333;
            }
            .table tbody tr:nth-child(even) {
                background-color: #f9f9f9;
            }
            .strong {
                text-align: left;
                font-weight: bold;
                color: #333;
            }
            .separator {
                margin: 0 20px;
                color: #777;
            }
        </style>
        `;
        html += `<body>
            <h1>Collection Report</h1>
            <div id="header"><p><strong>Report Date:</strong> ${new Date().toLocaleDateString()}</p></div>
            <table class="table"><thead><tr>`
        
        transactions.columns.forEach(column => {    
            html += `<th>${column || ''}</th>`
        })
        html += `</tr> </thead></tbody>`
        
        const keys = Object.keys(transactions.data[0]).filter(key => key !== '_index');
        
        transactions.data.forEach(transaction => {            
            html += `<tr>`
            keys.forEach(key => {
               html += `<td>${transaction[key] || ''}</td>`
            })
            html += `</tr>`

        });
        html += `</tbody></table>`
        
        return html;
    },

    render_pdf(html, opts = {}) {
        var formData = new FormData();
        formData.append("html", html);
        if (opts.orientation) {
            formData.append("orientation", opts.orientation);
        }
    
        var xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/method/frappe.utils.print_format.report_to_pdf");
        xhr.setRequestHeader("X-Frappe-CSRF-Token", frappe.csrf_token);
        xhr.responseType = "arraybuffer";
    
        xhr.onload = function (success) {
            if (this.status === 200) {
                var blob = new Blob([success.currentTarget.response], { type: "application/pdf" });
                var objectUrl = URL.createObjectURL(blob);
    
                let link = document.createElement("a");
                link.href = objectUrl;
                link.download = opts.report_name || "Transaction_Report.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        };
    
        xhr.send(formData);
    }
    
}

