import './style.css'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { setupCounter } from './counter.js'

import * as THREE from 'three'
import GUI from 'lil-gui'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * 🎨 MATERIALS (унікальні для кожної фігури)
 */
const boxMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000, roughness: 0.4 })
const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00, roughness: 0.4 })
const coneMaterial = new THREE.MeshStandardMaterial({ color: 0x0000ff, roughness: 0.4 })
const cylinderMaterial = new THREE.MeshStandardMaterial({ color: 0xffff00, roughness: 0.4 })
const torusMaterial = new THREE.MeshStandardMaterial({ color: 0xff00ff, roughness: 0.4 })

/**
 * Objects
 */
const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), boxMaterial)
const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 32), sphereMaterial)
const cone = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1, 32), coneMaterial)
const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 32), cylinderMaterial)
const torus = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.2, 16, 100), torusMaterial)

scene.add(box, sphere, cone, cylinder, torus)

/**
 * Positions
 */
box.position.x = -4
sphere.position.x = -2
cone.position.x = 0
cylinder.position.x = 2
torus.position.x = 4

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight)
camera.position.z = 8
scene.add(camera)

/**
 * Light (важливо для StandardMaterial)
 */
const light = new THREE.DirectionalLight(0xffffff, 1)
light.position.set(2, 2, 5)
scene.add(light)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(window.innerWidth, window.innerHeight)

/**
 * 📦 DEBUG UI (5+ параметрів)
 */
const gui = new GUI()

const params = {
    torusColor: '#18c526',
    waveSpeed: 2,
    waveAmplitude: 0.5,
    rotationSpeed: 0.1 ,
    boxColor: '#ff0000'
}

// 1. швидкість хвилі
gui.add(params, 'waveSpeed', 0.5, 5)

// 2. амплітуда хвилі
gui.add(params, 'waveAmplitude', 0, 2)

// 3. швидкість обертання
gui.add(params, 'rotationSpeed', 0, 0.1)

// 4. швидкість руху всіх об’єктів
gui.addColor(params, 'torusColor').onChange(() => {
    torusMaterial.color.set(params.torusColor)
})


// 5. 🎨 зміна кольору (BOX)
gui.addColor(params, 'boxColor').onChange(() => {
    boxMaterial.color.set(params.boxColor)
})

/**
 * Animation
 */
const clock = new THREE.Clock()

function animate() {
    requestAnimationFrame(animate)

    const t = clock.getElapsedTime()

    // rotation
    box.rotation.y += params.rotationSpeed
    sphere.rotation.y += params.rotationSpeed
    cone.rotation.y += params.rotationSpeed
    cylinder.rotation.y += params.rotationSpeed
    torus.rotation.y += params.rotationSpeed

    // wave movement
    box.position.y = Math.sin(t * params.waveSpeed) * params.waveAmplitude
    sphere.position.y = Math.sin(t * params.waveSpeed + 1) * params.waveAmplitude
    cone.position.y = Math.sin(t * params.waveSpeed + 2) * params.waveAmplitude
    cylinder.position.y = Math.sin(t * params.waveSpeed + 3) * params.waveAmplitude
    torus.position.y = Math.sin(t * params.waveSpeed + 4) * params.waveAmplitude

    renderer.render(scene, camera)
}

animate()