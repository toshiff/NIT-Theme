<template>
    <div v-if="chart_data.demand_vs_collection">
        <div class="flex justify-between">
            <div>
                <h3 class="chart-heading">Demand VS Collection <small>(IN LAKHS)</small></h3>
                <h3 class="chart-sub-heading">Demand for this year: {{
                    formatIndianCurrency(chart_data.demand_vs_collection.demand_for_this_year) }}</h3>
            </div>
            <div>
                <h3 class="chart-sub-heading-two">{{ module_name }}</h3>
            </div>
        </div>
        <Bar style="width: 100%;height: 250px;" :data="data" :options="options" :plugins="plugins" />
    </div>


</template>
<script>
import { Bar } from 'vue-chartjs'
import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale
} from 'chart.js'


ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const backgroundBar = {
    id: 'backgroundBar',
    enabled: true, // 👈 Custom flag
    beforeDraw(chart) {
        if (!backgroundBar.enabled) return; // 👈 Skip drawing if disabled

        const { ctx, chartArea: { top, bottom } } = chart;
        const meta = chart.getDatasetMeta(0);

        ctx.save();
        meta.data.forEach((bar) => {
            const { x, width } = bar;
            const barLeft = x - width / 2;
            ctx.fillStyle = '#CCCDD059';
            ctx.fillRect(barLeft, top, width, bottom - top);
        });
        ctx.restore();
    }
};

export default {
    name: 'BarChart',
    components: { Bar },
    props: {
        chart_data: {
            type: Object,
            required: true
        },
        module_name: {
            type: String,
            required: true
        },
    },
    data() {
        return {
            showBackgroundBar: true,
            chartRef: null, // for chart instance
            data: {
                labels: this.chart_data.demand_vs_collection.labels,
                datasets: this.chart_data.demand_vs_collection.datasets
            },
            plugins: [backgroundBar]
        }
    },
    methods: {
        formatIndianCurrency(amount) {
            if (isNaN(amount)) return amount;

            return new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 2,
            }).format(amount);
        }
    },
    computed: {

        options() {
            const self = this;

            return {
                responsive: true,
                maintainAspectRatio: true,
                indexAxis: 'x',
                scales: {
                    x: {
                        stacked: true,
                        title: {
                            display: true,
                            text: "Month"
                        },
                        grid: {
                            drawOnChartArea: false // Optional: hide vertical grid lines
                        }
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        max: this.chart_data.demand_vs_collection.demand_for_this_year / 12,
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
                    legend: {
                        display: true,
                        position: "bottom",

                        labels: {
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 8,
                            boxHeight: 8,
                            padding: 20,
                            generateLabels(chart) {
                                const original = ChartJS.defaults.plugins.legend.labels.generateLabels;
                                const defaultLabels = original(chart);

                                // Add dummy Demand legend with circle point
                                defaultLabels.unshift({
                                    text: "Demand",
                                    fillStyle: "#CCCDD059",
                                    strokeStyle: "#CCCDD059",
                                    lineWidth: 1,
                                    hidden: !backgroundBar.enabled,
                                    index: -1,
                                    pointStyle: 'circle',
                                    datasetIndex: null
                                });

                                // Filter out line chart datasets from legend
                                return defaultLabels.filter(label => {
                                    const dataset = chart.data.datasets[label.datasetIndex];
                                    return !dataset || dataset.type !== 'line';
                                });
                            }
                        },
                        onClick(e, legendItem, legend) {
                            if (legendItem.index === -1) {
                                backgroundBar.enabled = !backgroundBar.enabled;
                                legend.chart.update(); // ✅ Re-draw
                                return;
                            }

                            const chart = legend.chart;
                            const dataset = chart.data.datasets[legendItem.datasetIndex];
                            dataset.hidden = !dataset.hidden;
                            chart.update();
                        }
                    },
                    datalabels: {
                        color: '#111',
                        anchor: 'end',
                        align: 'end',
                        font: { size: 10 },
                        display: (context) => context.dataset.type !== 'line',
                        // rotation: -90,
                        formatter: (value, context) => {
                            if (value === 0 || context.dataset.type === 'line') return '';
                            return `${this.formatIndianCurrency(value)}`;
                        }
                    }
                }
            };
        }
    }
}
</script>
<!-- 
<script>
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'
import * as chart_data from './property_dashboard.js'
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const backgroundBar = {
    id: 'backgroundBar',
    beforeDraw: (chart) => {
        const { ctx, chartArea: { top, bottom }, data } = chart;

        ctx.save();
        const meta = chart.getDatasetMeta(0);

        meta.data.forEach((bar, index) => {
            const { x, width } = bar;
            const barLeft = x - width / 2;
            ctx.fillStyle = '#CCCDD059';
            ctx.fillRect(barLeft, top, width, bottom - top);
        });

        ctx.restore();
    }
};

export default {
    name: 'BarChart',
    components: { Bar },
    data() {
        return {
            showBackgroundBar: true,
            data: {
                labels: chart_data.demand_vs_collection.labels,
                datasets: chart_data.demand_vs_collection.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                indexAxis: 'x',
                scales: {
                    x: {
                        stacked: true,
                        title: {
                            display: true,
                            text: "Month"
                        }
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        suggestedMax: 200,
                        title: {
                            display: true,
                            text: "Collection in Lakhs"
                        }
                    }
                },
                plugins: {

                    legend: {
                        display: true,
                        position: "bottom",
                        labels: {
                            // Override the label generator to add a custom "Demand" legend
                            generateLabels(chart) {
                                const original = ChartJS.defaults.plugins.legend.labels.generateLabels;
                                const defaultLabels = original(chart);

                                // Insert a custom legend entry at the beginning
                                defaultLabels.unshift({
                                    text: "Demand",
                                    fillStyle: "#CCCDD059",   // Legend box color
                                    strokeStyle: "#CCCDD059", // Outline
                                    lineWidth: 1,
                                    hidden: !this.showBackgroundBar,
                                    index: -1               // Mark it as a dummy
                                });

                                // Filter out line charts (keep this part)
                                return defaultLabels.filter(label => {
                                    const dataset = chart.data.datasets[label.datasetIndex];
                                    return !dataset || dataset.type !== 'line';
                                });
                            }
                        },
                        onClick: (e, legendItem, legend) => {
                            if (legendItem.index === -1) {
                                // 👇 Toggle backgroundBar plugin
                                this.showBackgroundBar = !this.showBackgroundBar;
                                legend.chart.update();
                                return;
                            }

                            const chart = legend.chart;
                            const dataset = chart.data.datasets[legendItem.datasetIndex];
                            dataset.hidden = !dataset.hidden;
                            chart.update();
                        }
                        // labels: {
                        //     filter: function (legendItem, chartData) {
                        //         // 🔍 Hide the legend item for line chart
                        //         const dataset = chartData.datasets[legendItem.datasetIndex];
                        //         return dataset.type !== 'line';
                        //     }
                        // }
                    },
                    datalabels: {
                        color: '#111',
                        anchor: 'center',
                        font: { size: 10 },
                        display: (context) => {
                            return context.dataset.type !== 'line'; // 👈 Show labels only for non-line charts
                        },
                        rotation: -90, // 🔁 Rotate the text vertically
                        formatter: (value, context) => {
                            // 🧠 Show only for bar chart, not for line
                            if (value == 0 || context.dataset.type === 'line') return '';
                            return `${value}`;
                        }
                    }
                }

            },
            plugins: [backgroundBar]
        }
    },
    computed: {
        // 👇 Conditionally inject backgroundBar
        plugins() {
            return this.showBackgroundBar ? [backgroundBar] : [];
        }
    }

}
</script> -->