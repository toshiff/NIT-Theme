<template>

    <div class="key-details-container" v-if="props.chart_data.key_data">
        <div class="key-details-card">
            <div class="row">
                <div class="col">
                    <div class="">
                        <p class="key_label">Demand</p>
                        <p class="key_amount">{{ props.chart_data.key_data.demand.amount }}</p>
                        <p class="sub-text">({{ props.chart_data.key_data.demand.unit }})</p>
                    </div>
                </div>
                <div class="col">
                    <div class="">
                        <p class="key_label">Collection</p>
                        <p class="key_amount">{{ props.chart_data.key_data.collection.amount }}</p>
                        <p class="sub-text">({{ props.chart_data.key_data.collection.unit }})</p>
                    </div>
                </div>
                <div class="col">
                    <div class="">
                        <p class="key_label">Remaining</p>
                        <p class="key_amount remaining-amount">{{ props.chart_data.key_data.remaining.amount }}
                        </p>
                        <p class="sub-text"> ({{ props.chart_data.key_data.remaining.unit }})</p>

                    </div>
                </div>
                <!-- <div class="col">
                    <div class="">
                        <p class="key_label">Arrear</p>
                        <p class="key_amount">{{ props.chart_data.key_data.arrear.amount }}</p>
                        <p class="sub-text"> ({{ props.chart_data.key_data.arrear.unit }})</p>
                    </div>
                </div> -->
                <div class="col">
                    <div class="">
                        <p class="key_label">Status</p>
                        <p class="key_amount text-green">{{ props.chart_data.key_data.status.percentage_change
                            }}
                            <svg class="mr-2" width="20" height="18" viewBox="0 0 16 15" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M0.9729 14.2908V12.9206L2.2229 11.6706V14.2908H0.9729ZM4.30623 14.2908V9.58724L5.55623 8.33724V14.2908H4.30623ZM7.63957 14.2908V8.33724L8.88957 9.60807V14.2908H7.63957ZM10.9729 14.2908V9.60807L12.2229 8.35807V14.2908H10.9729ZM14.3062 14.2908V6.25391L15.5562 5.00391V14.2908H14.3062ZM0.9729 9.68182V7.92057L6.5979 2.29557L9.93123 5.62891L15.5562 0.00390625V1.76516L9.93123 7.39016L6.5979 4.05682L0.9729 9.68182Z"
                                    fill="#34D249" />
                            </svg>
                        </p>
                        <p class="sub-text">{{ props.chart_data.key_data.status.comparison }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
    chart_data: {
        type: Object,
        required: true
    }
});
</script>
