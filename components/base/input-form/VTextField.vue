<template>
  <input v-model="model" class="shadow appearance-none border rounded  py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"  :type="type" :placeholder="placeholder">
</template>

<script setup lang="ts">
const props = defineProps({
    placeholder: {
        type: String
    },
    type: {
      type: String,
      default: "text"
    }
})
const model = defineModel<Number>()
</script>

<style>

</style>