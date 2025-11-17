import type { CommandType } from './type'
import { defineStore } from 'pinia'
import { computed, ref, shallowRef } from 'vue'

export const useHistoryManagerStore = defineStore('useHistoryManagerStore', () => {
  console.log('init useHistoryManagerStore 1')

  const undoStack = ref<CommandType[]>([])
  const redoStack = ref<CommandType[]>([])

  const canUndo = computed(() => {
    return undoStack.value.length > 0
  })
  const canRedo = computed(() => {
    return redoStack.value.length > 0
  })

  function push(command: CommandType) {
    command.execute()
    undoStack.value.push(command)
    redoStack.value = []
  }
  function undo() {
    const command = undoStack.value.pop()
    if (command) {
      command.undo()
      redoStack.value.push(command)
    }
  }
  function redo() {
    const command = redoStack.value.pop()
    if (command) {
      command.execute()
      undoStack.value.push(command)
    }
  }

  const obj = {
    push,
    undo,
    redo,

    canUndo,
    canRedo,

    clear() {
      undoStack.value = []
      redoStack.value = []
    },
  }

  return obj
})

export type useHistoryManagerStoreReturn = ReturnType<typeof useHistoryManagerStore>
