<template>
    <h3 class="chart-heading">Analysis of Properties Without Mobile Numbers & Addresses</h3>
    <Bar :data="data" :options="options" />
</template>

<script>
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'
import * as chart_data from '../data/property_dashboard.js'
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

export default {
    name: 'BarChart',
    components: { Bar },
    data() {
        return {
            data: {
                labels: chart_data.analysis_of_properties_without_mobile_and_address.labels,
                datasets: chart_data.analysis_of_properties_without_mobile_and_address.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: "Count in Thousand"
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: "Cities"
                        }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                return context.raw + "K"; // Show value in 'K' for thousand
                            }
                        }
                    },
                    legend: {
                        display: true,
                        position: "bottom"
                    }
                }
            }
        }
    }
}
</script>