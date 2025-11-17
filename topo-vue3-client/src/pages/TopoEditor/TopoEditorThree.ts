import * as THREE from 'three'
import Stats from 'three/examples/jsm/libs/stats.module.js'
import { createDynamicFrameLimiter } from './util'
import { OrbitControls } from 'three/examples/jsm/Addons.js'

export class TopoEditorThree {
  private webglRenderer: THREE.WebGLRenderer
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private nodeGroup: THREE.Group
  private lineGroup: THREE.Group
  private mesaGroup: THREE.Group
  private textAreaGroup: THREE.Group
  private domElement: HTMLDivElement | null = null
  private frameLimiter: ReturnType<typeof createDynamicFrameLimiter>

  constructor(container: HTMLDivElement, width: number, height: number) {
    console.log('TopoEditorThree constructor 1')
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 1, 15000)
    const webglRenderer = new THREE.WebGLRenderer({
      antialias: true, // true/false表示是否开启反锯齿
      alpha: true, // true/false 表示是否可以设置背景色透明
      precision: 'highp', // highp/mediump/lowp 表示着色精度选择
      premultipliedAlpha: true, // true/false 表示是否可以设置像素深度（用来度量图像的分辨率）
      preserveDrawingBuffer: true, // true/false 表示是否保存绘图缓冲
      stencil: false, // false/true 表示是否使用模板字体或图案
    })
    webglRenderer.setSize(width, height)

    camera.position.set(10, 30, 50)
    camera.lookAt(0, 0, 0)
    scene.attach(camera)

    const frameLimiter = createDynamicFrameLimiter(60)
    webglRenderer.setAnimationLoop(frameLimiter.loop)

    frameLimiter.addCallback((delta, elapsedTime) => {
      webglRenderer.render(scene, camera)
    })

    const stats = new Stats()
    frameLimiter.addCallback((time) => {
      stats.update()
    })

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
    directionalLight.position.set(0, 1000, 0)
    scene.attach(directionalLight)

    const pointLight = new THREE.PointLight(0xffffff, 10, 5000, 0.1)
    pointLight.position.set(-500, 0, 0)
    camera.attach(pointLight)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    scene.attach(ambientLight)

    //坐标轴辅助
    const axesHelper = new THREE.AxesHelper(1000)
    scene.attach(axesHelper)

    //相机控制器
    const orbitControls = new OrbitControls(camera, webglRenderer.domElement)
    console.log('controls: ', orbitControls.target)
    orbitControls.minZoom = 0.5
    orbitControls.maxZoom = 2
    orbitControls.enableDamping = false
    //限制角度
    orbitControls.maxPolarAngle = Math.PI / 2
    orbitControls.addEventListener('change', () => {
      //
    })

    const gridHelper2 = new THREE.GridHelper(1000, 1000, 0xff0000, 0xeeeeee)
    scene.add(gridHelper2)
    const gridHelper1 = new THREE.GridHelper(1000, 100, 0xff0000, 0x00ff00)
    // gridHelper1.position.y = 0.1
    scene.add(gridHelper1)

    container.appendChild(webglRenderer.domElement)
    container.appendChild(stats.dom)

    const nodeGroup = new THREE.Group()
    const lineGroup = new THREE.Group()
    const mesaGroup = new THREE.Group()
    const textAreaGroup = new THREE.Group()
    scene.attach(nodeGroup)
    scene.attach(lineGroup)
    scene.attach(mesaGroup)
    scene.attach(textAreaGroup)

    this.nodeGroup = nodeGroup
    this.lineGroup = lineGroup
    this.mesaGroup = mesaGroup
    this.textAreaGroup = textAreaGroup

    this.domElement = container
    this.scene = scene
    this.camera = camera
    this.webglRenderer = webglRenderer
    this.frameLimiter = frameLimiter
    console.log('TopoEditorThree constructor 2')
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
    console.log('TopoEditorThree dispose ok')
  }
}
