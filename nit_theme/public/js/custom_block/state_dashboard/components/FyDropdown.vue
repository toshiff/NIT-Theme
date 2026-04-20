<template>
    <div class="dropdown dashboard-dropdown">
        <button class="filter-dropdown btn btn-outline btn-md flex" type="button" @click="toggleDropdown">
            <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M6 14.0558C5.35767 14.0558 4.8125 13.8317 4.3645 13.3836C3.91633 12.9356 3.69225 12.3904 3.69225 11.7481C3.69225 11.1057 3.91633 10.5606 4.3645 10.1126C4.8125 9.6644 5.35767 9.44031 6 9.44031C6.64233 9.44031 7.1875 9.6644 7.6355 10.1126C8.08367 10.5606 8.30775 11.1057 8.30775 11.7481C8.30775 12.3904 8.08367 12.9356 7.6355 13.3836C7.1875 13.8317 6.64233 14.0558 6 14.0558ZM2.30775 19.4981C1.80258 19.4981 1.375 19.3231 1.025 18.9731C0.675 18.6231 0.5 18.1955 0.5 17.6903V4.30581C0.5 3.80065 0.675 3.37306 1.025 3.02306C1.375 2.67306 1.80258 2.49806 2.30775 2.49806H3.69225V0.382812H5.23075V2.49806H12.8077V0.382812H14.3077V2.49806H15.6923C16.1974 2.49806 16.625 2.67306 16.975 3.02306C17.325 3.37306 17.5 3.80065 17.5 4.30581V17.6903C17.5 18.1955 17.325 18.6231 16.975 18.9731C16.625 19.3231 16.1974 19.4981 15.6923 19.4981H2.30775ZM2.30775 17.9981H15.6923C15.7692 17.9981 15.8398 17.966 15.9038 17.9018C15.9679 17.8378 16 17.7673 16 17.6903V8.30581H2V17.6903C2 17.7673 2.03208 17.8378 2.09625 17.9018C2.16025 17.966 2.23075 17.9981 2.30775 17.9981ZM2 6.80581H16V4.30581C16 4.22881 15.9679 4.15831 15.9038 4.09431C15.8398 4.03014 15.7692 3.99806 15.6923 3.99806H2.30775C2.23075 3.99806 2.16025 4.03014 2.09625 4.09431C2.03208 4.15831 2 4.22881 2 4.30581V6.80581Z"
                    fill="#A2B1C8" />
            </svg>

            <span>FY: {{ modelValue }}</span>
        </button>

        <ul class="dropdown-menu show mt-2" v-if="isOpen" style="position: absolute;">
            <li v-for="option in options" :key="option">
                <a class="dropdown-item" href="#" @click.prevent="selectOption(option)">
                    FY: {{ option }}
                </a>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue'

const props = defineProps({
    modelValue: {
        type: String,
        required: true,
    },
    options: {
        type: Array,
        default: () => ['2023-2024', '2024-2025', '2025-2026'],
    },
})

const emit = defineEmits(['update:modelValue'])

const isOpen = ref(false)

const toggleDropdown = () => {
    isOpen.value = !isOpen.value
}

const selectOption = (option) => {
    emit('update:modelValue', option)
    isOpen.value = false
}
</script>

<!-- DropdownButton.vue
<template>
    <div class="dropdown" ref="dropdown" @click.stop="toggle">
        <button class="btn btn-outline border border-secondary btn-md px-5 mr-2 dropdown-toggle">
            {{ label }}
        </button>
        <ul v-show="open" class="dropdown-menu show">
            <li v-for="(item, i) in items" :key="i">
                <a class="dropdown-item" href="#" @click="select(item)">{{ item }}</a>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
    label: String,
    items: Array,
})

const emit = defineEmits(['select'])

const open = ref(false)
const dropdown = ref(null)

function toggle() {
    open.value = !open.value
}

function select(item) {
    emit('select', item)
    open.value = false
}

function handleClickOutside(event) {
    if (dropdown.value && !dropdown.value.contains(event.target)) {
        open.value = false
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.dropdown-menu.show {
    display: block;
    position: absolute;
    z-index: 1000;
}
</style> -->