function injectTableBoxStyles() {
  if (document.getElementById('table-box-styles')) return;

  const style = document.createElement('style');
  style.id = 'table-box-styles';
  style.innerHTML = `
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

  `;
  document.head.appendChild(style);
}

injectTableBoxStyles();


window.nit_theme.TabCard = {
  name: 'TabCard',
  props: {
    data: {
      type: Object,
      required: true
    },
    isActive: Boolean,
    selectedCardId: [String, Number]
  },
  emits: ['select', 'stat-click'],
  methods: {
    selectCard() {
      this.$emit('select', this.data.module);
    },
    onStatClick(module, category, linkType) {
      if (!this.isActive) return;
      this.$emit('stat-click', { module, category, linkType });
    },
    getColorClass(type) {
      const colorMap = {
        new: 'badge-success text-white',
        transfer: 'badge-warning text-dark',
        cancelled: 'badge-danger text-white',
        pending: 'badge-primary text-white',
        completed: 'badge-info text-white'
      };
      const selectedClass = type === this.selectedCardId ? 'border border-dark' : '';
      return `${colorMap[type] || 'badge-secondary'} ${selectedClass}`;
    }
  },
  template: `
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
  `
};
