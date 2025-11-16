import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { TopoDataType, TopoStructureDataType } from './type'
import { DefaultTopoData } from './defaultData'
import { useStorage } from '@vueuse/core'

export const useTopoEditorData = defineStore('useTopoEditorData', () => {
  console.log('init useTopoEditorData 1')

  const initialTopoStructureData: TopoStructureDataType = {
    id: '',
    projectId: '',
    name: 'name',
    graph: '{}',
  }

  const topoData = ref<TopoDataType>(DefaultTopoData)

  const localTopoData = useStorage('topo-vue3-client-topo-data', null)
  console.log('localTopoData: ', localTopoData)

  async function loadTopoData() {
    if (localTopoData.value) {
      topoData.value = JSON.parse(JSON.stringify(localTopoData.value))
    } else {
      topoData.value = JSON.parse(JSON.stringify(DefaultTopoData))
    }
  }
  async function resetTopoData() {}
  async function saveTopoData() {}

  const obj = {
    topoData,

    loadTopoData,
    resetTopoData,
    saveTopoData,
  }
  return obj
})
