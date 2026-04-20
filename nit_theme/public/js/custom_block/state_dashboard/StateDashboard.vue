<template>
  <div class="container vue-custom-block">
    <div class="row">
      <div v-if="dashboard_store.dashboard_data.length > 0" class="col dashboard-selection">
        <button v-for="dashboard in dashboard_store.dashboard_data" type="button" class="dashboard-button btn btn-lg"
          :class="{ active: current_dashboard === dashboard.name }"
          @click="current_dashboard = dashboard.name; selected_dashboard = dashboard">
          {{ dashboard.module }}
        </button>
        <hr class="key-details-hr">
      </div>
    </div>
    <PropertyStateDashboard v-if="dashboard_store.dashboard_data.length > 0" :key="current_dashboard"
      :dashboard_data="dashboard_data" />
    <div v-if="dashboard_store.dashboard_data.length == 0" class="row">
      <div class="col">
        <div class="alert alert-warning" role="alert">
          No data available for the any dashboard.
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted, computed } from 'vue';
import { useStateDashboardStore } from "./state_dashboard_store";
import PropertyStateDashboard from './PropertyStateDashboard.vue';



let selected_dashboard = ref({})
let current_dashboard = ref()
// create a store
const dashboard_store = useStateDashboardStore();

onMounted(async () => {
  await dashboard_store.get_dashboard();
  selected_dashboard.value = dashboard_store.dashboard_data[0];
  current_dashboard.value = selected_dashboard.value.name;
});


const dashboard_data = computed(() => {
  try {
    if (!selected_dashboard.value || !selected_dashboard.value.raw_json_data) {
      return {};
    }
    return JSON.parse(selected_dashboard.value.raw_json_data);
  } catch (err) {
    console.error("Error parsing raw_json_data:", err);
    return {};
  }
});

</script>
