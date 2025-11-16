import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useTopoEditorData = defineStore('useTopoEditorData', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }

  const obj = {
    count,
    doubleCount,
    increment,
  }
  return obj
})
