<template>
    <div v-if="chart_data.total_collection" class="total-collection-chart">
        <h3 class="chart-heading mb-0">Total Collection <small>(IN LAKHS)</small></h3>
        <h3 class="chart-heading green">{{ chart_data.total_collection.total_collection }}</h3>
        <div class="custom-legend-chart flex justify-between align-center">
            <Doughnut ref="doughnutChart" style="width: 50%; height: 250px;" :data="data" :options="options" />
            <div class="custom-legend">
                <div v-for="(label, index) in data.labels" :key="index" class="legend-item"
                    @click="toggleDataset(index)" :class="{ 'disabled': hiddenSegments.includes(index) }"
                    style="cursor: pointer;">
                    <span class="legend-color"
                        :style="{ backgroundColor: data.datasets[0].backgroundColor[index] }"></span>
                    <span class="legend-label">{{ label }}</span>
                    <span class="legend-value">{{ formatIndianCurrency(data.datasets[0].data[index]) }}</span>
                </div>
            </div>
        </div>
    </div>

</template>

<script lang="ts">
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'vue-chartjs'
// import * as chart_data from './property_dashboard.js'
import ChartDataLabels from 'chartjs-plugin-datalabels'


ChartJS.register(ArcElement, Tooltip, Legend)
ChartJS.register(ChartDataLabels)

export default {
    name: 'App',
    components: {
        Doughnut
    },
    props: {
        chart_data: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            hiddenSegments: [] as number[],
            data: {
                labels: this.chart_data.total_collection.labels,
                datasets: this.chart_data.total_collection.datasets
            },
            options: {
                responsive: false,
                maintainAspectRatio: true,
                borderWidth: 0,
                plugins: {
                    legend: {
                        display: false, 
                    },
                    datalabels: {
                        display: false
                    }
                }
            }
        }
    },
    methods: {
        toggleDataset(index: number) {
            const chart: any = this.$refs.doughnutChart?.chart

            if (chart) {
                const meta = chart.getDatasetMeta(0)
                const segment = meta.data[index]

                // Toggle visibility
                segment.hidden = !segment.hidden

                // Track hidden index
                if (segment.hidden) {
                    this.hiddenSegments.push(index)
                } else {
                    this.hiddenSegments = this.hiddenSegments.filter(i => i !== index)
                }

                chart.update()
            }
        },
        formatIndianCurrency(amount) {
            if (isNaN(amount)) return amount;

            return new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 2,
            }).format(amount);
        }
    }
}
</script>