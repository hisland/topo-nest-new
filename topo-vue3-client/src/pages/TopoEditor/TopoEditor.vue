<template>
  <LayoutUpDown style="height: 100%" v-if="isLoaded">
    <template #up>
      <TopBar />
    </template>
    <template #down>
      <BottomBar />
    </template>
    <template #default>
      <LayoutLeftRight>
        <template #left>
          <LeftSidebar />
        </template>
        <template #right>
          <RightSidebar />
        </template>
        <template #default>
          <TopoCanvas />
        </template>
      </LayoutLeftRight>
    </template>
  </LayoutUpDown>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import TopBar from './components/TopBar.vue'
import LeftSidebar from './components/LeftSidebar.vue'
import RightSidebar from './components/RightSidebar.vue'
import TopoCanvas from './components/TopoCanvas.vue'
import BottomBar from './components/BottomBar.vue'

import LayoutUpDown from '@/components/LayoutUpDown/LayoutUpDown.vue'
import LayoutLeftRight from '@/components/LayoutLeftRight/LayoutLeftRight.vue'

import { useTopoEditorData } from './useTopoEditorData'
const topoEditorData = useTopoEditorData()

const isLoaded = ref(false)
onMounted(async () => {
  await topoEditorData.loadTopoData()
  console.log('topoEditorData: ', topoEditorData.topoData)
  isLoaded.value = true
})
</script>

<style scoped lang="scss"></style>
