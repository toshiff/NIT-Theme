<template>
    <h3 class="chart-heading">Service Revenue</h3>
    <Pie :data="data" :options="options" />
</template>

<script lang="ts">
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'vue-chartjs'
import * as chart_data from './property_dashboard.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default {
    name: 'App',
    components: {
        Pie
    },
    data() {
        console.log(chart_data)
        return {
            data: {
                labels: chart_data.service_revenue.labels,
                datasets: chart_data.service_revenue.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: "bottom"
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                let value = context.raw.toLocaleString("en-IN") + " (IN LAKHS)";
                                return value;
                            }
                        }
                    }
                }
            }
        }
    }
}
</script>