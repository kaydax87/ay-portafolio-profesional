<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue"

const canvas = ref<HTMLCanvasElement | null>(null)
let disposeScene: (() => void) | null = null

onMounted(async () => {
  const element = canvas.value
  if (!element) return

  try {
    const THREE = await import("three")
    const renderer = new THREE.WebGLRenderer({ canvas: element, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.z = 6.8

    const cluster = new THREE.Group()
    // Keep the orbit system visually centered on the portrait instead of the
    // full-height visual column, whose lower breathing room is intentional.
    cluster.position.y = 0.42
    scene.add(cluster)

    const shellGeometry = new THREE.IcosahedronGeometry(1.62, 2)
    const shellMaterial = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.42,
    })
    const shell = new THREE.LineSegments(new THREE.EdgesGeometry(shellGeometry), shellMaterial)
    cluster.add(shell)

    const innerGeometry = new THREE.IcosahedronGeometry(1.08, 1)
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: 0x0f9f91,
      transparent: true,
      opacity: 0.08,
      wireframe: true,
    })
    const inner = new THREE.Mesh(innerGeometry, innerMaterial)
    cluster.add(inner)

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.38,
      wireframe: true,
    })
    const rings = [
      new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 8, 120), ringMaterial),
      new THREE.Mesh(new THREE.TorusGeometry(1.86, 0.01, 8, 120), ringMaterial),
    ]
    rings[0].rotation.x = Math.PI * 0.42
    rings[0].rotation.y = Math.PI * 0.16
    rings[1].rotation.x = Math.PI * 0.72
    rings[1].rotation.z = Math.PI * 0.24
    rings.forEach((ring) => cluster.add(ring))

    const particleGeometry = new THREE.BufferGeometry()
    const particlePositions = new Float32Array(96 * 3)
    for (let index = 0; index < particlePositions.length; index += 3) {
      const radius = 2.05 + Math.random() * 1.25
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      particlePositions[index] = radius * Math.sin(phi) * Math.cos(theta)
      particlePositions[index + 1] = radius * Math.cos(phi)
      particlePositions[index + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    particleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(particlePositions, 3))
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.035,
      transparent: true,
      opacity: 0.75,
    })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    cluster.add(particles)

    const pointer = { x: 0, y: 0 }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let animationFrame = 0

    const resize = () => {
      const bounds = element.getBoundingClientRect()
      const width = Math.max(bounds.width, 1)
      const height = Math.max(bounds.height, 1)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    const handlePointer = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.45
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.45
    }

    const render = (elapsed = 0) => {
      cluster.rotation.y = elapsed * 0.12 + pointer.x
      cluster.rotation.x = Math.sin(elapsed * 0.22) * 0.12 + pointer.y
      inner.rotation.z = elapsed * -0.18
      particles.rotation.y = elapsed * 0.05
      renderer.render(scene, camera)
    }

    const animate = (time: number) => {
      render(time * 0.001)
      animationFrame = window.requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener("resize", resize)
    element.addEventListener("pointermove", handlePointer, { passive: true })

    if (reducedMotion) render()
    else animationFrame = window.requestAnimationFrame(animate)

    disposeScene = () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener("resize", resize)
      element.removeEventListener("pointermove", handlePointer)
      shellGeometry.dispose()
      shell.geometry.dispose()
      shellMaterial.dispose()
      innerGeometry.dispose()
      innerMaterial.dispose()
      rings[0].geometry.dispose()
      rings[1].geometry.dispose()
      ringMaterial.dispose()
      particleGeometry.dispose()
      particleMaterial.dispose()
      renderer.dispose()
    }
  } catch {
    // The CSS grid remains as a graceful fallback when WebGL is unavailable.
  }
})

onBeforeUnmount(() => {
  disposeScene?.()
  disposeScene = null
})
</script>

<template>
  <canvas ref="canvas" class="three-backdrop" aria-hidden="true" />
</template>
