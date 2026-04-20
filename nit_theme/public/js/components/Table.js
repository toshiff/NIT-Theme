
window.nit_theme.Table = {
  name: 'Table',
  props: {
    headers: { type: Array, required: true },
    rows: { type: Array, required: true },
    showPagination: { type: Boolean, default: false },
    rowsPerPageOptions: {
      type: Array,
      default: () => [5, 10, 50]
    },
    rowsPerPage: { type: Number, default: 10 },
    serverSidePagination: { type: Boolean, default: false },
    currentPage: { type: Number, default: 1 },
    total_count: { type: Number, default: 0 }
  },
  emits: ['cell-click', 'page-change'],
  data() {
    return {
      localPage: 1,
      userInputPage: '1',
      selectedRowsPerPage: this.rowsPerPage
    };
  },
  watch: {
    currentPage(newVal) {
      if (this.serverSidePagination) {
        this.userInputPage = String(newVal);
      }
    },
    rows() {
      if (!this.serverSidePagination) {
        this.localPage = 1;
      }
    },
    selectedRowsPerPage() {
      if (!this.serverSidePagination) {
        this.localPage = 1;
      }
    }
  },
  computed: {
    effectivePage() {
      return this.serverSidePagination ? this.currentPage : this.localPage;
    },
    totalPages() {
      if (this.serverSidePagination) {
        return Math.max(1, Math.ceil(this.total_count / this.selectedRowsPerPage));
      }
      return Math.max(1, Math.ceil(this.rows?.length / this.selectedRowsPerPage));
    },
    paginatedRows() {
      if (!this.showPagination || this.serverSidePagination) return this.rows;

      const start = (this.localPage - 1) * this.selectedRowsPerPage;
      return this.rows.slice(start, start + this.selectedRowsPerPage);
    }
  },
  methods: {
    onCellClick(row, key) {
      this.$emit('cell-click', { row, key });
    },
    prevPage() {
      if (this.effectivePage > 1) {
        if (this.serverSidePagination) {
          this.$emit('page-change', {
            page: this.currentPage - 1,
            pageSize: this.selectedRowsPerPage
          });
        } else {
          this.localPage--;
        }
      }
    },
    nextPage() {
      if (this.effectivePage < this.totalPages) {
        if (this.serverSidePagination) {
          this.$emit('page-change', {
            page: this.currentPage + 1,
            pageSize: this.selectedRowsPerPage
          });
        } else {
          this.localPage++;
        }
      }
    },
    onPageInputChange() {
      let pageNum = parseInt(this.userInputPage);
      if (isNaN(pageNum) || pageNum < 1) pageNum = 1;
      else if (pageNum > this.totalPages) pageNum = this.totalPages;

      if (this.serverSidePagination) {
        this.$emit('page-change', {
          page: pageNum,
          pageSize: this.selectedRowsPerPage
        });
      } else {
        this.localPage = pageNum;
      }
    },
    onPageInputBlur() {
      if (this.userInputPage === '' || isNaN(parseInt(this.userInputPage))) {
        this.userInputPage = String(this.effectivePage);
      }
    },
    onRowsPerPageChange(event) {
      this.selectedRowsPerPage = parseInt(event.target.value);
      if (this.serverSidePagination) {
        this.$emit('page-change', {
          page: 1,
          pageSize: this.selectedRowsPerPage
        });
      } else {
        this.localPage = 1;
      }
    }
  },
  template: `
    <div>
      <div class="table-responsive">
        <table class="table table-bordered table-box">
          <thead>
            <tr>
              <th v-for="header in headers" :key="header.id">
                {{ header.label }}
              </th>
            </tr>
          </thead>
         <tbody>
          <tr v-if="paginatedRows?.length === 0">
            <td :colspan="headers?.length" class="text-center text-muted py-4">
              <i class="bi bi-info-circle me-2"></i> No Data Found
            </td>
          </tr>
          <tr
            v-for="(row, rowIndex) in paginatedRows"
            :key="rowIndex"
            :style="row.rowColor ? { backgroundColor: row.rowColor } : {}"
          >
            <td
              v-for="(header, colIndex) in headers"
              :key="colIndex"
              :class="header.isClickable ? 'clickable-cell' : ''"
              @click="header.isClickable && onCellClick(row, header.id)"
            >
              {{ row[header.id] }}
            </td>
          </tr>
          </tbody>

        </table>
      </div>

      <div v-if="showPagination" class="d-flex align-items-center justify-content-between flex-wrap mt-3 gap-3 p-2 border rounded bg-light">
        <!-- Rows per page selector -->
        <div class="d-flex align-items-center gap-2">
          <label for="rowsPerPageSelect" class="mb-0 small text-secondary fw-semibold">Rows per page:</label>
          <select
            id="rowsPerPageSelect"
            class="form-select form-select-sm shadow-sm"
            style="width: 70px;"
            v-model="selectedRowsPerPage"
            @change="onRowsPerPageChange"
          >
            <option v-for="opt in rowsPerPageOptions" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </div>

        <!-- Pagination controls -->
        <div class="d-flex align-items-center gap-2">
          <button
            class="btn btn-sm btn-outline-primary rounded-pill"
            :disabled="effectivePage <= 1"
            @click="prevPage"
            title="Previous Page"
          >
            &laquo;
          </button>

          <span class="small text-secondary">Page</span>

          <input
            type="text"
            v-model="userInputPage"
            @change="onPageInputChange"
            @blur="onPageInputBlur"
            style="width: 50px; text-align: center;"
            class="form-control form-control-sm shadow-sm rounded-pill"
            title="Enter page number"
          />

          <span class="small text-secondary">of {{ totalPages }}</span>

          <button
            class="btn btn-sm btn-outline-primary rounded-pill"
            :disabled="effectivePage >= totalPages"
            @click="nextPage"
            title="Next Page"
          >
            &raquo;
          </button>
        </div>
      </div>
    </div>
  `
};

const style = document.createElement('style');
style.textContent = `
    .table-box {
      border-collapse: collapse;
      background-color: #fff;
    }
    .table-box th {
      background-color: #f8f9fa;
      font-weight: 600;
      text-align: left;
    }
    .table-box td, .table-box th {
      padding: 8px 12px;
      border: 1px solid #dee2e6;
    }
    .clickable-cell {
      cursor: pointer;
      color: #0d6efd;
    }
    .clickable-cell:hover {
      background-color: #e9f2ff;
    }
    .table-box .text-muted {
      font-style: italic;
    }
`;
document.head.appendChild(style);
