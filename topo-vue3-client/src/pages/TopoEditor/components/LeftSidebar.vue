<template>
  <div class="flex flex-col h-full bg-gray-900 text-white">
    <!-- 上半部分：搜索和拓扑/区块 -->
    <div class="flex flex-col p-4 border-b border-gray-700">
      <!-- 搜索栏 -->
      <div class="relative mb-4">
        <input
          type="text"
          placeholder="请输入名称"
          class="w-full px-3 py-2 pl-8 bg-gray-800 border border-gray-700 rounded text-sm focus:outline-none focus:border-blue-500"
        />
        <svg
          class="absolute left-2 top-2.5 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <!-- 拓扑和区块 -->
      <div class="space-y-2">
        <div class="flex items-center cursor-pointer hover:text-blue-400">
          <span class="mr-2">&gt;</span>
          <span>拓扑</span>
        </div>
        <div class="flex items-center cursor-pointer hover:text-blue-400">
          <span class="mr-2">&gt;</span>
          <span>区块</span>
        </div>
      </div>
    </div>

    <!-- 下半部分：资源 -->
    <div class="flex-1 flex flex-col p-4 overflow-hidden">
      <div class="mb-4">
        <h3 class="text-sm font-semibold mb-3">资源</h3>

        <!-- 下拉菜单和搜索 -->
        <div class="space-y-2 mb-4">
          <select
            class="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm focus:outline-none focus:border-blue-500"
          >
            <option>请选择</option>
          </select>
          <div class="relative">
            <input
              type="text"
              placeholder="请输入名称"
              class="w-full px-3 py-2 pl-8 bg-gray-800 border border-gray-700 rounded text-sm focus:outline-none focus:border-blue-500"
            />
            <svg
              class="absolute left-2 top-2.5 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        <!-- 资源网格 -->
        <div class="flex-1 overflow-y-auto">
          <div class="grid grid-cols-3 gap-3">
            <div
              v-for="(resource, index) in resources"
              :key="index"
              class="flex flex-col items-center p-2 bg-gray-800 rounded hover:bg-gray-700 cursor-pointer transition"
            >
              <div class="w-12 h-12 bg-gray-700 rounded mb-1 flex items-center justify-center">
                <span class="text-xs">📦</span>
              </div>
              <span class="text-xs text-center truncate w-full">{{ resource }}</span>
            </div>
          </div>
        </div>

        <!-- 分页 -->
        <div class="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
          <span class="text-xs text-gray-400">共{{ totalResources }}条</span>
          <div class="flex items-center gap-2">
            <button class="px-2 py-1 text-xs bg-gray-800 hover:bg-gray-700 rounded">&lt;</button>
            <button
              v-for="page in totalPages"
              :key="page"
              :class="[
                'px-2 py-1 text-xs rounded',
                currentPage === page ? 'bg-blue-600 text-white' : 'bg-gray-800 hover:bg-gray-700',
              ]"
            >
              {{ page }}
            </button>
            <button class="px-2 py-1 text-xs bg-gray-800 hover:bg-gray-700 rounded">&gt;</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const resources = ref([
  '信号控...',
  '入侵检测',
  '服务器',
  'PLC',
  '西门子...',
  '自动驾...',
  '外网网络',
  '高校',
  '水务场...',
  '数字钥...',
  '实车B',
  '实车A',
  '审计入...',
  '三层交...',
])

const totalResources = ref(38)
const currentPage = ref(1)
const totalPages = ref(3)
</script>

<style scoped></style>
