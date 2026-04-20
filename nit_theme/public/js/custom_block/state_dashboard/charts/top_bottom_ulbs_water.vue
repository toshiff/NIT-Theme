<template>
    <div class="container p-0 top_performing_table">
        <!-- <div class="flex justify-content-end align-items-center mb-4">
            <div class="btn-group toggle-group" role="group">
                <button type="button" class="btn"
                    :class="{ 'btn-primary': selected === 'inr', 'btn-light': selected !== 'inr' }"
                    @click="selected = 'inr'">
                    Collection In ₹
                </button>
                <button type="button" class="btn"
                    :class="{ 'btn-primary': selected === 'percent', 'btn-light': selected !== 'percent' }"
                    @click="selected = 'percent'">
                    Collection In %
                </button>
            </div>
        </div> -->
        <div class="row">
            <div v-if="props.chart_data.top_5_performing_ulbs" class="col-md-12">
                <div class="ulb-top-table">
                    <h5 class="top-header">
                        Top 5 <span>Performing ULB’s </span>
                        <small>(Demand in LAKHS)</small>
                    </h5>
                    <table class="table table-hover">
                        <thead>
                            <tr>
                                <th>ULB</th>
                                <th>Cash</th>
                                <th>Cheque</th>
                                <th>POS</th>
                                <th>UPI</th>
                                <th>Total</th>
                                <th>Percentage</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item, index in props.chart_data.top_5_performing_ulbs"
                                :class="'top-row-' + (index)" :key="index">
                                <td class="ulb">{{ item.ulb }}</td>
                                <td>{{ item.cash }}</td>
                                <td>{{ item.cheque }}</td>
                                <td>{{ item.pos }}</td>
                                <td>{{ item.upi }}</td>
                                <td class="total">{{ item.total }}</td>
                                <td class="percent">{{ item.percentage }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

            </div>
            <div v-if="props.chart_data.bottom_5_performing_ulbs" class="col-md-12 mt-3">
                <div class="ulb-bottom-table">
                    <h5 class="bottom-header">Bottom 5 <span>Performing ULB’s </span><small>(Demand in
                            LAKHS)</small></h5>
                    <table class="table table-hover">
                        <thead>

                            <tr>
                                <th>ULB</th>
                                <th>Cash</th>
                                <th>Cheque</th>
                                <th>POS</th>
                                <th>UPI</th>
                                <th>Total</th>
                                <th>Percentage</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item, index in props.chart_data.bottom_5_performing_ulbs"
                                :class="'bottom-row-' + (index)">
                                <td class="ulb">{{ item.ulb }}</td>
                                <td>{{ item.cash }}</td>
                                <td>{{ item.cheque }}</td>
                                <td>{{ item.pos }}</td>
                                <td>{{ item.upi }}</td>
                                <td class="total">{{ item.total }}</td>
                                <td class="percent">{{ item.percentage }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

    </div>

</template>

<script setup>
import { ref } from 'vue';
// import * as chart_data from './property_dashboard.js'
let selected = ref("inr");


const props = defineProps({
    chart_data: {
        type: Object,
        required: true
    },
    module_name: {
        type: String,
        required: true
    },
});

let chart_data = props.chart_data;



</script>

<style>
h1 {
    color: #42b983;
}

.vue-test-container {
    background-color: aqua;
}
</style>