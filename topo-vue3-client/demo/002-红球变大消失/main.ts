import * as THREE from 'three'
import { gsap } from 'gsap'

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
camera.position.z = 3

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const geometry = new THREE.SphereGeometry(0.2, 32, 32)
const material = new THREE.MeshStandardMaterial({ color: 0xff0000, transparent: true })
const sphere = new THREE.Mesh(geometry, material)
scene.add(sphere)

const light = new THREE.DirectionalLight(0xffffff, 1)
light.position.set(3, 3, 3)
scene.add(light)

function loopGrowFade() {
  sphere.scale.set(1, 1, 1)
  material.opacity = 1

  gsap.to(sphere.scale, {
    x: 3,
    y: 3,
    z: 3,
    duration: 2,
    ease: 'power2.out',
  })

  gsap.to(material, {
    opacity: 0,
    duration: 2,
    ease: 'power2.out',
    onComplete: loopGrowFade,
  })
}

loopGrowFade()

function animate() {
  requestAnimationFrame(animate)
  renderer.render(scene, camera)
}

animate()

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})
