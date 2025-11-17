<template>
  <div class="flex items-center justify-between bg-gray-800 text-white px-4 py-2 h-12">
    <!-- 左侧标题 -->
    <div class="text-lg font-semibold">可视化拓扑编辑</div>

    <!-- 中间试验名称 -->
    <div class="flex-1 text-center">
      <span class="text-sm">试验名称: </span>
      <span class="text-sm text-gray-400">123</span>
    </div>

    <!-- 右侧操作和3D轴 -->
    <div class="flex items-center gap-4">
      <button
        class="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm"
        @click="topoEditorData.nodeAddTest()"
      >
        添加
      </button>
      <button
        class="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm"
        @click="topoEditorData.undo()"
      >
        撤销
      </button>
      <button
        class="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm"
        @click="topoEditorData.redo()"
      >
        重做
      </button>

      <!-- 重置和保存按钮 -->
      <button class="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm">重置</button>
      <button class="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm">保存</button>

      <!-- 3D轴指示器 -->
      <div class="flex items-center gap-2 text-xs">
        <span class="text-red-400">X</span>
        <span class="text-green-400">Y</span>
        <span class="text-blue-400">Z</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTopoEditorData } from '../useTopoEditorData'

const topoEditorData = useTopoEditorData()

onMounted(async () => {
  topoEditorData.loadTopoData()
})
</script>

<style scoped></style>
