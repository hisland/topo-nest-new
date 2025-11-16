<template>
  <div class="flex items-center gap-3 bg-gray-800 text-white px-4 py-2 h-10">
    <label class="flex items-center gap-2 text-sm cursor-pointer">
      <input
        v-model="enabled"
        type="checkbox"
        class="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
      />
      <span>参考平面高度:</span>
    </label>
    <input
      v-model.number="height"
      type="number"
      :disabled="!enabled"
      class="w-20 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-sm focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const enabled = ref(true)
const height = ref(0)
</script>

<style scoped></style>
