<template>
    <div v-if="chart_data.year_or_year_trend">
        <h3 class="chart-heading">Year on Year Trend <small>(IN LAKHS)</small></h3>
        <Bar style="width: 100%;height: 250px;" :data="data" :options="options" :plugins="plugins" />
    </div>
</template>

<script>
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'

import ChartDataLabels from 'chartjs-plugin-datalabels';
ChartJS.register(ChartDataLabels, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const backgroundBar = {
    id: 'backgroundBar',
    enabled: true,
    beforeDraw(chart) {
        if (!backgroundBar.enabled) return;

        const { ctx, chartArea: { left, right }, scales: { y } } = chart;
        const meta = chart.getDatasetMeta(0);

        ctx.save();
        meta.data.forEach((bar, index) => {
            const yCenter = bar.y;
            const barHeight = bar.height;
            const top = yCenter - barHeight / 2;

            ctx.fillStyle = '#D6DBED66'; // light gray-blue background
            ctx.fillRect(left, top, right - left, barHeight); // draw horizontally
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
        }
    },
    data() {
        return {
            plugins: [backgroundBar],
            data: {
                labels: this.chart_data.year_or_year_trend.labels,
                datasets: this.chart_data.year_or_year_trend.datasets
            },
            options: {
                indexAxis: "y", // Horizontal Bar Chart
                scales: {
                    x: {
                        beginAtZero: true,
                        position: 'top',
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
                        title: {
                            display: true,
                            text: "Year"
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

                        anchor: function (context) {
                            const value = context.dataset.data[context.dataIndex];
                            return value < 100 ? 'end' : 'center';  // e.g., place label inside bar if value is small
                        },
                        align: function (context) {
                            const value = context.dataset.data[context.dataIndex];
                            return value < 100 ? 'right' : 'right';  // match the anchor
                        },
                        color: "#000000B2",
                        formatter: function (value) {
                            return value.toFixed(2);
                        },

                    }

                }
            }
        }
    }
}
</script>