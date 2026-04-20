(()=>{function s(){if(document.getElementById("tab-panel-styles"))return;let e=document.createElement("style");e.id="tab-panel-styles",e.innerHTML=`
    .custom-tab-panel {
      display: flex;
      border-bottom: 2px solid #d1d5db;
      background-color: #f9fafb;
      padding: 0.25rem 0.5rem;
      border-radius: 0.375rem 0.375rem 0 0;
    }

    .custom-tab-panel .tab-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 500;
      color: #4b5563;
      padding: 0.5rem 1rem;
      margin-right: 0.5rem;
      border-radius: 0.375rem 0.375rem 0 0;
      transition: all 0.2s ease;
      cursor: pointer;
    }

    .custom-tab-panel .tab-item:hover {
      color: #1e3a8a;
      background-color: #eef2ff;
    }

    .custom-tab-panel .tab-item.active-tab {
      background-color: white;
      color: #2563eb;
      font-weight: 500;
      border: 1px solid #d1d5db;
      border-bottom: 3px solid transparent;
      transition: all 0.2s;
      padding: 16px 24px;
    }

    .custom-tab-panel .tab-icon {
      width: 16px;
      height: 16px;
    }

    .custom-tab-panel .tab-count {
      background-color: #1e3a8a;
      color: white;
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.125rem 0.5rem;
      border-radius: 9999px;
      margin-left: auto;
    }
  `,document.head.appendChild(e)}s();window.enp_theme=window.enp_theme||{};window.enp_theme.TabPanel={name:"TabPanel",props:{tabs:{type:Array,required:!0},modelValue:{type:String,required:!0}},emits:["update:modelValue"],methods:{selectTab(e){this.$emit("update:modelValue",e)}},template:`
    <div class="custom-tab-panel">
      <div
        v-for="tab in tabs"
        :key="tab.module"
        @click="selectTab(tab.module)"
        class="tab-item"
        :class="{ 'active-tab': modelValue === tab.module }"
      >
        <img v-if="tab.icon" :src="tab.icon" alt="" class="tab-icon" />
        <span>{{ tab.label }}</span>
        <span v-if="tab.count !== undefined && tab.count > 0" class="tab-count">
          {{ tab.count }}
        </span>
       
      </div>
    </div>
  `};function l(){if(document.getElementById("table-box-styles"))return;let e=document.createElement("style");e.id="table-box-styles",e.innerHTML=`
    .link {
      color: #1e3a8a;
      font-weight: 500;
      text-decoration: underline;
      transition: color 0.3s ease, text-decoration 0.3s ease;
    }

    .link:hover {
      color: #0d47a1;
      text-decoration: underline;
    }

    .my-link {
    display: flex
    }

  `,document.head.appendChild(e)}l();window.enp_theme.TabCard={name:"TabCard",props:{data:{type:Object,required:!0},isActive:Boolean,selectedCardId:[String,Number]},emits:["select","stat-click"],methods:{selectCard(){this.$emit("select",this.data.module)},onStatClick(e,t,a){!this.isActive||this.$emit("stat-click",{module:e,category:t,linkType:a})},getColorClass(e){let t={new:"badge-success text-white",transfer:"badge-warning text-dark",cancelled:"badge-danger text-white",pending:"badge-primary text-white",completed:"badge-info text-white"},a=e===this.selectedCardId?"border border-dark":"";return`${t[e]||"badge-secondary"} ${a}`}},template:`
    <div
      @click="selectCard"
      class="card mb-3 shadow-sm"
      :class="{ 'border-primary': isActive }"
      style="cursor: pointer;"
    >
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center">
          <h5 class="card-title font-weight-bold text-dark mb-1">{{ data.title }}</h5>
          <h4 class="text-dark font-weight-bold mb-0">{{ data.total_count }}</h4>
        </div>

        <p class="card-text text-muted mb-3" v-if="data.description">
          {{ data.description }}
        </p>

        <div class="d-flex flex-wrap align-items-start">
          <template v-for="(category, index) in data.categories" :key="category.category">
            <div class="d-flex align-items-start px-2 py-1 mr-3 mb-2 border-0">
              <small class="font-weight-bold text-primary mb-1">
                {{ category.label }}
              </small>

              <div v-if="Array.isArray(category.links)" class="my-link">
                <a
                  v-for="link in category.links"
                  :key="link.type"
                  class="d-flex align-items-center font-weight-bold mb-1 link"
                  style="cursor: pointer;"
                  @click.stop="onStatClick(data.module, category.category, link.type)"
                >
                  <span class="mr-1">{{ link.label }}:</span>
                  <span class="text-dark">{{ link.count }}</span>
                </a>
              </div>
            </div>

            <!-- Divider -->
            <div
              v-if="index < data.categories.length - 1"
              class="border-left mx-2"
              style="height: 36px;"
            ></div>
          </template>
        </div>
      </div>
    </div>
  `};window.enp_theme.Table={name:"Table",props:{headers:{type:Array,required:!0},rows:{type:Array,required:!0},showPagination:{type:Boolean,default:!1},rowsPerPageOptions:{type:Array,default:()=>[5,10,50]},rowsPerPage:{type:Number,default:10},serverSidePagination:{type:Boolean,default:!1},currentPage:{type:Number,default:1},total_count:{type:Number,default:0}},emits:["cell-click","page-change"],data(){return{localPage:1,userInputPage:"1",selectedRowsPerPage:this.rowsPerPage}},watch:{currentPage(e){this.serverSidePagination&&(this.userInputPage=String(e))},rows(){this.serverSidePagination||(this.localPage=1)},selectedRowsPerPage(){this.serverSidePagination||(this.localPage=1)}},computed:{effectivePage(){return this.serverSidePagination?this.currentPage:this.localPage},totalPages(){var e;return this.serverSidePagination?Math.max(1,Math.ceil(this.total_count/this.selectedRowsPerPage)):Math.max(1,Math.ceil(((e=this.rows)==null?void 0:e.length)/this.selectedRowsPerPage))},paginatedRows(){if(!this.showPagination||this.serverSidePagination)return this.rows;let e=(this.localPage-1)*this.selectedRowsPerPage;return this.rows.slice(e,e+this.selectedRowsPerPage)}},methods:{onCellClick(e,t){this.$emit("cell-click",{row:e,key:t})},prevPage(){this.effectivePage>1&&(this.serverSidePagination?this.$emit("page-change",{page:this.currentPage-1,pageSize:this.selectedRowsPerPage}):this.localPage--)},nextPage(){this.effectivePage<this.totalPages&&(this.serverSidePagination?this.$emit("page-change",{page:this.currentPage+1,pageSize:this.selectedRowsPerPage}):this.localPage++)},onPageInputChange(){let e=parseInt(this.userInputPage);isNaN(e)||e<1?e=1:e>this.totalPages&&(e=this.totalPages),this.serverSidePagination?this.$emit("page-change",{page:e,pageSize:this.selectedRowsPerPage}):this.localPage=e},onPageInputBlur(){(this.userInputPage===""||isNaN(parseInt(this.userInputPage)))&&(this.userInputPage=String(this.effectivePage))},onRowsPerPageChange(e){this.selectedRowsPerPage=parseInt(e.target.value),this.serverSidePagination?this.$emit("page-change",{page:1,pageSize:this.selectedRowsPerPage}):this.localPage=1}},template:`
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
  `};var i=document.createElement("style");i.textContent=`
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
`;document.head.appendChild(i);})();
//# sourceMappingURL=components.bundle.NGS4E7YR.js.map
