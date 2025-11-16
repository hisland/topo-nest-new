<template>
  <div class="h-full w-80 bg-gray-900 text-white overflow-y-auto">
    <div class="p-4">
      <h2 class="text-lg font-semibold mb-4">场景配置</h2>

      <!-- 基础配置 -->
      <div class="mb-6">
        <div class="flex items-center mb-3">
          <span class="text-green-400 mr-2">√</span>
          <h3 class="font-semibold">基础配置</h3>
        </div>

        <!-- 默认视角 -->
        <div class="mb-4">
          <label class="block text-sm mb-2">默认视角</label>
          <button class="w-full px-3 py-2 mb-2 bg-blue-600 hover:bg-blue-700 rounded text-sm">
            使用当前画面视角
          </button>
          <div class="grid grid-cols-3 gap-2">
            <input
              v-model="defaultView.x"
              type="number"
              placeholder="X"
              class="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm focus:outline-none focus:border-blue-500"
            />
            <input
              v-model="defaultView.y"
              type="number"
              placeholder="Y"
              class="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm focus:outline-none focus:border-blue-500"
            />
            <input
              v-model="defaultView.z"
              type="number"
              placeholder="Z"
              class="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <!-- 地面背景 -->
        <div class="mb-4">
          <label class="block text-sm mb-2">地面背景</label>
          <button
            class="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded text-sm border border-gray-700"
          >
            +
          </button>
        </div>

        <!-- 环境盒子 -->
        <div>
          <label class="block text-sm mb-2">环境盒子</label>
          <div class="grid grid-cols-4 gap-2">
            <div
              v-for="(env, index) in environmentBoxes"
              :key="index"
              :class="[
                'w-full h-16 rounded border-2 cursor-pointer',
                selectedEnvBox === index ? 'border-blue-500' : 'border-gray-700',
              ]"
              :style="{ backgroundColor: env.color }"
              @click="selectedEnvBox = index"
            ></div>
          </div>
        </div>
      </div>

      <!-- 连线样式 -->
      <div class="mb-6">
        <div class="flex items-center mb-3">
          <span class="text-green-400 mr-2">√</span>
          <h3 class="font-semibold">连线样式</h3>
        </div>

        <!-- 连线粗细 -->
        <div class="mb-4">
          <div class="flex items-center justify-between mb-2">
            <label class="text-sm">连线粗细</label>
            <span class="text-sm text-gray-400">{{ connectionThickness }}</span>
          </div>
          <input v-model="connectionThickness" type="range" min="1" max="10" class="w-full" />
        </div>

        <!-- 连线颜色 -->
        <div>
          <label class="block text-sm mb-2">连线颜色</label>
          <input
            v-model="connectionColor"
            type="color"
            class="w-full h-10 bg-gray-800 border border-gray-700 rounded cursor-pointer"
          />
          <input
            v-model="connectionColor"
            type="text"
            class="w-full mt-2 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <!-- 攻击线 -->
      <div>
        <div class="flex items-center mb-3">
          <span class="text-green-400 mr-2">√</span>
          <h3 class="font-semibold">攻击线</h3>
        </div>

        <!-- 运动速度 -->
        <div class="mb-4">
          <div class="flex items-center justify-between mb-2">
            <label class="text-sm">运动速度</label>
            <span class="text-sm text-gray-400">{{ attackSpeed }}</span>
          </div>
          <input v-model="attackSpeed" type="range" min="1" max="10" class="w-full" />
        </div>

        <!-- 线条粗细 -->
        <div class="mb-4">
          <div class="flex items-center justify-between mb-2">
            <label class="text-sm">线条粗细</label>
            <span class="text-sm text-gray-400">{{ attackLineThickness }}</span>
          </div>
          <input v-model="attackLineThickness" type="range" min="1" max="10" class="w-full" />
        </div>

        <!-- 线条样式 -->
        <div class="mb-4">
          <label class="block text-sm mb-2">线条样式</label>
          <div class="grid grid-cols-4 gap-2">
            <div
              v-for="(style, index) in lineStyles"
              :key="index"
              :class="[
                'w-full h-12 rounded border-2 cursor-pointer flex items-center justify-center',
                selectedLineStyle === index ? 'border-blue-500' : 'border-gray-700',
              ]"
              :style="{ backgroundColor: style.color }"
              @click="selectedLineStyle = index"
            >
              <div class="w-8 h-0.5" :style="{ backgroundColor: style.lineColor }"></div>
            </div>
          </div>
        </div>

        <!-- 预览攻击线按钮 -->
        <button class="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-sm">
          预览攻击线
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const defaultView = ref({ x: 0, y: 0, z: 0 })
const connectionThickness = ref(1)
const connectionColor = ref('#ffffff')
const attackSpeed = ref(1)
const attackLineThickness = ref(1)
const selectedEnvBox = ref(0)
const selectedLineStyle = ref(0)

const environmentBoxes = [
  { color: '#1e3a5f' },
  { color: '#000000' },
  { color: '#4a90e2' },
  { color: '#87ceeb' },
]

const lineStyles = [
  { color: '#1a1a1a', lineColor: '#ff0000' },
  { color: '#1a1a1a', lineColor: '#0000ff' },
  { color: '#1a1a1a', lineColor: '#00ff00' },
  { color: '#1a1a1a', lineColor: '#ffaa00' },
]
</script>

<style scoped>
input[type='range'] {
  -webkit-appearance: none;
  appearance: none;
  height: 4px;
  background: #374151;
  border-radius: 2px;
  outline: none;
}

input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: #3b82f6;
  border-radius: 50%;
  cursor: pointer;
}

input[type='range']::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #3b82f6;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}
</style>
