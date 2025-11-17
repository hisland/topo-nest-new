import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { SceneCfg, TopoDataType, TopoNodeType, TopoStructureDataType } from './type'
import { DefaultNodeConfig, DefaultTopoData } from './defaultData'
import { useStorage } from '@vueuse/core'
import * as treeWalkUtil from 'tree-walk-util'
import { getUuiD } from './util'
import mod1Url from './fbx/server.fbx?url'

import { TopoEditorThree } from '@/pages/TopoEditor/TopoEditorThree'

console.log('mod1Url: ', mod1Url)

export const useTopoEditorData = defineStore('useTopoEditorData', () => {
  console.log('init useTopoEditorData 123')

  const initialTopoStructureData: TopoStructureDataType = {
    id: '',
    projectId: '',
    name: 'name',
    graph: '{}',
  }

  const topoData = ref<TopoDataType>(DefaultTopoData)
  const nodeMapById = computed(() => {
    const mm = new Map<string, TopoNodeType>()
    treeWalkUtil.treeWalkDeep(topoData.value.nodeList, (item: TopoNodeType) => {
      mm.set(item.id, item)
    })
    return mm
  })

  const localTopoData = useStorage<TopoDataType>('topo-vue3-client-topo-data', DefaultTopoData)
  console.log('localTopoData: ', localTopoData)

  async function loadTopoData() {
    if (localTopoData.value) {
      topoData.value = JSON.parse(JSON.stringify(localTopoData.value))
    } else {
      topoData.value = JSON.parse(JSON.stringify(DefaultTopoData))
      localTopoData.value = topoData.value
    }
  }
  async function resetTopoData() {
    topoData.value = JSON.parse(JSON.stringify(localTopoData.value))
  }
  async function saveTopoData() {
    localTopoData.value = topoData.value
  }

  const obj = {
    three: null as TopoEditorThree | null,
    topoData,
    nodeMapById,

    loadTopoData,
    resetTopoData,
    saveTopoData,

    setThree(three: TopoEditorThree) {
      obj.three = three
    },

    nodeAddTest() {
      const item = JSON.parse(JSON.stringify(DefaultNodeConfig))
      Object.assign(item, {
        id: getUuiD('node'),
        modelUrl: mod1Url,
        label: 'testNode',
        position: [0, 0, 0],
      })
      obj.nodeBatchAdd([item])
    },

    undo() {},
    redo() {},

    nodeBatchAdd(itemList: TopoNodeType[]) {
      topoData.value.nodeList.push(item)
    },
    nodeBatchRemove(idList: string[]) {
      topoData.value.nodeList.splice(index, 1)
    },
    nodeBatchSet(itemList: TopoNodeType[]) {
      topoData.value.nodeList[index] = item
    },

    selectionDuplicate(idList: string[]) {
      topoData.value.nodeList[index] = item
    },
    selectionAdd(idList: string[]) {
      topoData.value.nodeList[index] = item
    },
    selectionSet(idList: string[]) {
      topoData.value.nodeList[index] = item
    },

    setSceneCfg(sceneCfg: SceneCfg) {
      topoData.value.sceneCfg = sceneCfg
    },
  }
  return obj
})
