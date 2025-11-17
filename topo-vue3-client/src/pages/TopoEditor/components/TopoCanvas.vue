<template>
  <div class="containerRef" ref="containerRef"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch, onBeforeUnmount } from 'vue'
import { TopoEditorThree } from '@/pages/TopoEditor/TopoEditorThree'
import { useElementSize, watchDebounced } from '@vueuse/core'
import { useTopoEditorData } from '../useTopoEditorData'

const topoEditorData = useTopoEditorData()

let topoEditorThree: TopoEditorThree | null = null

const containerRef = ref<HTMLDivElement | null>(null)
const elmSize = useElementSize(containerRef)

watchDebounced(
  () => [elmSize.width.value, elmSize.height.value],
  ([newWidth, newHeight]) => {
    console.log('TopoCanvas watchDebounced', newWidth, newHeight)
    if (newWidth && newHeight) {
      topoEditorThree?.updateSize(newWidth, newHeight)
    }
  },
  {
    immediate: false,
    debounce: 100,
  },
)

onMounted(() => {
  console.log('TopoCanvas onMounted 123')
  if (containerRef.value) {
    console.log('TopoCanvas onMounted elmSize', elmSize.width.value, elmSize.height.value)
    topoEditorThree = new TopoEditorThree(
      containerRef.value,
      elmSize.width.value,
      elmSize.height.value,
    )
    topoEditorData.setThree(topoEditorThree)
  }
})
onBeforeUnmount(() => {
  topoEditorThree?.dispose()
})
</script>

<style scoped lang="scss">
.containerRef {
  width: 100%;
  height: 100%;
  canvas {
    width: 100%;
    height: 100%;
    display: block;
  }
}
</style>
