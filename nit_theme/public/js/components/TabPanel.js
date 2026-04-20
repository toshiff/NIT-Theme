function injectTabPanelStyles() {
  if (document.getElementById('tab-panel-styles')) return;

  const style = document.createElement('style');
  style.id = 'tab-panel-styles';
  style.innerHTML = `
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
  `;
  document.head.appendChild(style);
}

injectTabPanelStyles();

window.nit_theme = window.nit_theme || {};
window.nit_theme.TabPanel = {
  name: 'TabPanel',
  props: {
    tabs: { type: Array, required: true },
    modelValue: { type: String, required: true }
  },
  emits: ['update:modelValue'],
  methods: {
    selectTab(module) {
      this.$emit('update:modelValue', module);
    }
  },
  template: `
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
  `
};
