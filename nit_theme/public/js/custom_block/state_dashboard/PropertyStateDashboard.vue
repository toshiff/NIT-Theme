<template>
    <div v-if="chart_data">
        <div class="row dashboard-filter">
            <div class="col flex justify-content-end">
                <FyDropdown v-model="selectedFY" :options="fyOptions" />
            </div>
        </div>
        <div class="row dashboard-row">
            <div class="col-md-12 p-2">
                <KeyData :key="selectedFY" :chart_data="chart_data" />
            </div>
            <div class="col-md-5 p-2">
                <div class="dashboard-card">
                    <TotalCollection v-if="chart_data.total_collection" :key="selectedFY" :chart_data="chart_data" />
                </div>
            </div>
            <div class="col-md-7 p-2">
                <div class="dashboard-card">
                    <DemandVSCollection v-if="chart_data.demand_vs_collection" :key="selectedFY"
                        :chart_data="chart_data" :module_name="module_name" />
                </div>
            </div>
        </div>
        <div class="row dashboard-row">
            <div class="col-md-5 p-2">
                <div class="dashboard-card">
                    <YearOrYearTrend v-if="chart_data.year_or_year_trend" :key="selectedFY" :chart_data="chart_data" />
                </div>
            </div>
            <div class="col-md-7 p-2">
                <div class="dashboard-card">
                    <CollectionTrend v-if="chart_data.collection_trend" :key="selectedFY" :chart_data="chart_data" />
                </div>
            </div>
        </div>
        <div class="row dashboard-row">
            <div class="col-md-12 p-2">
                <TopBottomULB :key="selectedFY" :chart_data="chart_data" :module_name="module_name" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useStateDashboardStore } from "./state_dashboard_store";
import DemandVSCollection from './charts/demand_vs_collection.vue'
import TotalCollection from './charts/total_collection.vue'
import YearOrYearTrend from './charts/year_or_year_trend.vue'
import CollectionTrend from './charts/collection_trend.vue'
import KeyData from './charts/key_data.vue'
import TopBottomULB from './charts/top_bottom_ulbs.vue'

import FyDropdown from './components/FyDropdown.vue'
const selectedFY = ref('2024-2025')
const fyOptions = ['2024-2025', '2025-2026']

// import * as property_dashboard from './data/property_dashboard.js'
import * as property_dashboard_empty from './data/property_dashboard_empty.js'

let module_name = "PROPERTY"

const props = defineProps({
    dashboard_data: {
        type: Object,
        required: true
    }
});

let chart_data = ref()

watch(
    () => props.dashboard_data,
    (newVal) => {
        chart_data.value = newVal;
    },
    { immediate: true }
);


watch(selectedFY, (newVal) => {
    if (newVal === '2025-2026') {
        chart_data.value = property_dashboard_empty.data;
    } else {
        chart_data.value = props.dashboard_data;
    }
});

</script>
