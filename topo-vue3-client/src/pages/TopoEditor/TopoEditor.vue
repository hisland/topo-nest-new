<template>
  <LayoutUpDown style="height: 100%">
    <template #up>
      <TopBar :experiment-name="experimentName" />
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
import { ref } from 'vue'
import TopBar from './components/TopBar.vue'
import LeftSidebar from './components/LeftSidebar.vue'
import RightSidebar from './components/RightSidebar.vue'
import TopoCanvas from './components/TopoCanvas.vue'
import BottomBar from './components/BottomBar.vue'

import LayoutUpDown from '@/components/LayoutUpDown/LayoutUpDown.vue'
import LayoutLeftRight from '@/components/LayoutLeftRight/LayoutLeftRight.vue'

const experimentName = ref<string | undefined>(undefined)
</script>

<style scoped lang="scss"></style>
