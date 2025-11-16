import * as THREE from 'three'

export class TopoEditorThree {
  private webglRenderer: THREE.WebGLRenderer
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private objects: THREE.Object3D[] = []
  private lights: THREE.Light[] = []
  private animationFrameId: number | null = null
  private isPlaying = false
  private isPaused = false
  private isStopped = false
  private isInitialized = false
  private domElement: HTMLDivElement | null = null

  constructor(container: HTMLDivElement) {
    this.domElement = container
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    this.webglRenderer = new THREE.WebGLRenderer()
    this.domElement.appendChild(this.webglRenderer.domElement)
  }

  updateSize(width: number, height: number) {
    const aspect = width / height
    this.webglRenderer.setSize(width, height)
    this.camera.aspect = aspect
    this.camera.updateProjectionMatrix()
  }

  dispose() {
    this.webglRenderer.dispose()
    this.domElement?.removeChild(this.webglRenderer.domElement)
    this.domElement = null
  }
}
