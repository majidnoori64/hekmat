<template>
    <button class="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded">
     {{label}}
    </button>
</template>

<script setup >
const props = defineProps({
    label: {
        type: String,
        default: "button"
    }
})

</script>

<style>

</style>