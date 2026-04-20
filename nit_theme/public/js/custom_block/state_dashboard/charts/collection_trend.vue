<template>
    <div v-if="chart_data.collection_trend">
        <h3 class="chart-heading">Collection Trend <small>(IN LAKHS)</small></h3>
        <div>
            <Line style="width: 100%;height: 250px;" :data="data" :options="options" />
        </div>
    </div>
</template>

<script>
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js'
import { Line } from 'vue-chartjs'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
)

export default {
    name: 'LineChart',
    components: { Line },
    props: {
        chart_data: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            data: {
                labels: this.chart_data.collection_trend.labels,
                datasets: this.chart_data.collection_trend.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: "Month"
                        },
                        border: {
                            display: false,
                            dash: [3, 3],
                            dashOffset: 6
                        },
                        grid: {
                            color: '#00001A26',
                            tickBorderDash: [1, 1]
                        }
                    },
                    y: {
                        beginAtZero: true,

                        title: {
                            display: true,
                            text: "Collection in Lakhs"
                        },
                        border: {
                            display: false,
                            dash: [3, 3],
                            dashOffset: 6
                        },
                        grid: {
                            color: '#00001A26',
                            tickBorderDash: [1, 1]
                        }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                return context.raw.toFixed(2) + " Lacs";
                            }
                        }
                    },
                    legend: {
                        display: true,
                        position: "bottom",
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 8,
                            boxHeight: 8,
                            padding: 20,
                        }
                    },
                    datalabels: {
                        display: false // No need for values inside the donut
                    }
                }
            }
        }
    }
}
</script>
