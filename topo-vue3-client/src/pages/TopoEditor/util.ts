import * as THREE from 'three'

let count = 0
export function getUuiD(prefix: string): string {
  return `${prefix}_${Date.now()}_${count++}`
}

export type CallbackFn = (delta: number, elapsedTime: number) => void
export function createDynamicFrameLimiter(fps = 30) {
  const clock = new THREE.Clock() // 创建时钟
  const frameDuration = 1 / fps // 每帧时间间隔（秒）
  let accumulatedTime = 0 // 累积时间
  const callbacks: CallbackFn[] = [] // 存储渲染逻辑的数组
  function loop() {
    const delta = clock.getDelta() // 获取自上一帧的时间间隔
    const elapsedTime = clock.getElapsedTime()
    accumulatedTime += delta
    // 如果达到帧时间间隔，执行渲染逻辑
    if (accumulatedTime >= frameDuration) {
      callbacks.forEach((callback) => callback(accumulatedTime, elapsedTime)) // 执行所有渲染逻辑
      accumulatedTime = 0
    }
  }
  return {
    loop, // 给 renderer.setAnimationLoop 使用
    addCallback(callback: CallbackFn) {
      callbacks.push(callback) // 动态添加渲染逻辑
    },
    removeCallback(callback: CallbackFn) {
      const index = callbacks.indexOf(callback)
      if (index > -1) callbacks.splice(index, 1) // 动态移除渲染逻辑
    },
    clearCallbacks() {
      callbacks.length = 0 // 清空所有渲染逻辑
    },
  }
}
