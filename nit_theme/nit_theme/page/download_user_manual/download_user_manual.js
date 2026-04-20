
initVuePage("download-user-manual", {
    data() {
        return {
            moduleName: null,
            pdfList: [],
            loading: false,
            error: null,
        };
    },
    methods: {
        async fetchPdfs() {
            this.loading = true;
            this.error = null;
            try {
                const res = await frappe.call({
                    method: "nit_theme.nit_theme.page.download_user_manual.download_user_manual.get_pdfs",
                    args: { module_name: this.moduleName },
                });
                this.pdfList = res.message || [];
            } catch (e) {
                console.error(e);
                this.error = "Failed to load PDFs.";
            } finally {
                this.loading = false;
            }
        },

        async viewPdf(fileUrl) {
            try {
                const res = await frappe.call({
                    method: "nit_theme.nit_theme.page.download_user_manual.download_user_manual.download_user_manual",
                    args: { file_url: fileUrl },
                });

                const byteCharacters = atob(res.message.file_data);
                const byteNumbers = new Array(byteCharacters.length);
                for (let i = 0; i < byteCharacters.length; i++) {
                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                }
                const byteArray = new Uint8Array(byteNumbers);
                const blob = new Blob([byteArray], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                window.open(url, "_blank");
            } catch (e) {
                console.error(e);
                frappe.msgprint("Failed to load PDF.");
            }
        },

        async downloadPdf(fileUrl) {
            try {
                const res = await frappe.call({
                    method: "nit_theme.nit_theme.page.download_user_manual.download_user_manual.download_user_manual",
                    args: { file_url: fileUrl },
                });

                const byteCharacters = atob(res.message.file_data);
                const byteNumbers = new Array(byteCharacters.length);
                for (let i = 0; i < byteCharacters.length; i++) {
                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                }
                const byteArray = new Uint8Array(byteNumbers);

                const blob = new Blob([byteArray], { type: "application/pdf" });
                const a = document.createElement("a");
                a.href = URL.createObjectURL(blob);
                a.download = res.message.file_name;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            } catch (e) {
                console.error(e);
                frappe.msgprint("Failed to download PDF.");
            }
        },

        getQueryParam(key) {
            const params = new URLSearchParams(window.location.search);
            return params.get(key);
        }
    },

    mounted() {
        this.moduleName = this.getQueryParam("module");
        if (this.moduleName) {
            this.fetchPdfs();
        } else {
            this.error = "No module provided in query params.";
        }
    },

    template: `
        <div class="p-4 bg-white rounded-lg shadow">
            <h3 class="mb-4">User Manual - {{ moduleName }}</h3>

            <div v-if="loading">Loading PDFs...</div>
            <div v-if="error" class="text-danger">{{ error }}</div>

            <ul v-if="pdfList.length" class="list-group">
                <li v-for="(pdf, idx) in pdfList" :key="idx" 
                    class="list-group-item d-flex justify-content-between align-items-center">
                    <span class="font-weight-bold">{{ pdf.document_name }}</span>
                    <div>
                        <button class="btn btn-sm btn-primary mr-2" @click="viewPdf(pdf.upload_user_manual)">View</button>
                        <button class="btn btn-sm btn-success" @click="downloadPdf(pdf.upload_user_manual)">Download</button>
                    </div>
                </li>
            </ul>

            <div v-else-if="!loading">No PDFs found.</div>
        </div>
    `
});



