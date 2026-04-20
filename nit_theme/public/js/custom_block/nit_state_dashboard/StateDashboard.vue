<template>
  <div class="container vue-custom-block">
    <div class="row">
      <div v-if="dashboard_store.dashboard_data.length > 0" class="col dashboard-selection">
        <button v-for="dashboard in dashboard_store.dashboard_data" type="button" class="dashboard-button btn btn-lg"
          :class="{ active: current_dashboard === dashboard.name }"
          @click="current_dashboard = dashboard.name; selected_dashboard = dashboard">
          {{ dashboard.dashboard_name }}
        </button>
        <hr class="key-details-hr">
      </div>
    </div>
    <div>
      <iframe ref="iframeRef" width="100%" style="height: 500px" :key="selected_dashboard.name"
        :src="selected_dashboard.iframe_link" frameborder="0"></iframe>
    </div>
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
import { ref, onMounted, } from 'vue';
import { useStateDashboardStore } from "./state_dashboard_store";


const iframeRef = ref(null);
let selected_dashboard = ref({})
let current_dashboard = ref({})
// create a store
const dashboard_store = useStateDashboardStore();

onMounted(async () => {
  await dashboard_store.get_dashboard();
  selected_dashboard.value = dashboard_store.dashboard_data[0];
  current_dashboard.value = selected_dashboard.value.name;
});

</script>
