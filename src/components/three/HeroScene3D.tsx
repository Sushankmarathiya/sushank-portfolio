import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function createCircleSprite(colorHex: string): THREE.CanvasTexture {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (ctx) {
    const center = size / 2
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center)
    gradient.addColorStop(0, colorHex)
    gradient.addColorStop(0.55, colorHex)
    gradient.addColorStop(1, 'rgba(20, 43, 69, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function buildEdgeStruts(
  sourceGeometry: THREE.BufferGeometry,
  radius: number,
  material: THREE.Material,
): { mesh: THREE.InstancedMesh; strutGeo: THREE.CylinderGeometry } {
  const wireGeo = new THREE.WireframeGeometry(sourceGeometry)
  const posAttr = wireGeo.getAttribute('position')

  // Deduplicate undirected edges so each strut is rendered once
  const uniqueEdges: Array<[THREE.Vector3, THREE.Vector3]> = []
  const seen = new Set<string>()
  const quantize = (v: THREE.Vector3) =>
    `${Math.round(v.x * 1000)},${Math.round(v.y * 1000)},${Math.round(v.z * 1000)}`

  for (let i = 0; i < posAttr.count; i += 2) {
    const a = new THREE.Vector3().fromBufferAttribute(posAttr, i)
    const b = new THREE.Vector3().fromBufferAttribute(posAttr, i + 1)
    const ka = quantize(a)
    const kb = quantize(b)
    const key = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`
    if (!seen.has(key)) {
      seen.add(key)
      uniqueEdges.push([a, b])
    }
  }
  wireGeo.dispose()

  const strutGeo = new THREE.CylinderGeometry(radius, radius, 1, 12, 1, false)
  const instanced = new THREE.InstancedMesh(strutGeo, material, uniqueEdges.length)

  const up = new THREE.Vector3(0, 1, 0)
  const dir = new THREE.Vector3()
  const mid = new THREE.Vector3()
  const quat = new THREE.Quaternion()
  const scale = new THREE.Vector3()
  const mat4 = new THREE.Matrix4()

  uniqueEdges.forEach(([a, b], idx) => {
    dir.subVectors(b, a)
    const len = dir.length()
    mid.addVectors(a, b).multiplyScalar(0.5)
    quat.setFromUnitVectors(up, dir.normalize())
    scale.set(1, len, 1)
    mat4.compose(mid, quat, scale)
    instanced.setMatrixAt(idx, mat4)
  })

  instanced.instanceMatrix.needsUpdate = true
  return { mesh: instanced, strutGeo }
}

function buildVertexNodes(
  sourceGeometry: THREE.BufferGeometry,
  nodeRadius: number,
  material: THREE.Material,
): { mesh: THREE.InstancedMesh; nodeGeo: THREE.SphereGeometry } {
  const posAttr = sourceGeometry.getAttribute('position')
  const uniqueVerts: THREE.Vector3[] = []
  const seen = new Set<string>()

  for (let i = 0; i < posAttr.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(posAttr, i)
    const key = `${Math.round(v.x * 1000)},${Math.round(v.y * 1000)},${Math.round(v.z * 1000)}`
    if (!seen.has(key)) {
      seen.add(key)
      uniqueVerts.push(v)
    }
  }

  const nodeGeo = new THREE.SphereGeometry(nodeRadius, 16, 16)
  const instanced = new THREE.InstancedMesh(nodeGeo, material, uniqueVerts.length)
  const mat4 = new THREE.Matrix4()

  uniqueVerts.forEach((v, idx) => {
    mat4.makeTranslation(v.x, v.y, v.z)
    instanced.setMatrixAt(idx, mat4)
  })

  instanced.instanceMatrix.needsUpdate = true
  return { mesh: instanced, nodeGeo }
}

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglReady, setWebglReady] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglReady(false)
      return
    }

    const getHDScale = () => Math.min(Math.max(window.devicePixelRatio || 1, 2), 3)

    const width = container.clientWidth || 480
    const height = container.clientHeight || 480

    renderer.setPixelRatio(getHDScale())
    renderer.setSize(width, height, false)
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.z = 8.2

    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    // 1. HD Outer Icosahedron Lattice (true 3D anti-aliased cylindrical struts + sphere joints)
    const outerSourceGeo = new THREE.IcosahedronGeometry(1.88, 1)
    const outerStrutMat = new THREE.MeshStandardMaterial({
      color: 0x142b45,
      roughness: 0.35,
      metalness: 0.45,
      transparent: true,
      opacity: 0.78,
    })
    const { mesh: outerLattice, strutGeo: outerStrutGeo } = buildEdgeStruts(
      outerSourceGeo,
      0.013,
      outerStrutMat,
    )
    rootGroup.add(outerLattice)

    const vertexMat = new THREE.MeshStandardMaterial({
      color: 0x142b45,
      roughness: 0.25,
      metalness: 0.6,
    })
    const { mesh: vertexNodes, nodeGeo: vertexNodeGeo } = buildVertexNodes(
      outerSourceGeo,
      0.034,
      vertexMat,
    )
    rootGroup.add(vertexNodes)
    outerSourceGeo.dispose()

    // 2. HD Inner Coral Orange Octahedron Cage (true 3D struts)
    const coreSourceGeo = new THREE.OctahedronGeometry(1.04, 0)
    const coreStrutMat = new THREE.MeshStandardMaterial({
      color: 0xff765e,
      emissive: 0xff765e,
      emissiveIntensity: 0.22,
      roughness: 0.28,
      metalness: 0.35,
    })
    const { mesh: coreCage, strutGeo: coreStrutGeo } = buildEdgeStruts(
      coreSourceGeo,
      0.017,
      coreStrutMat,
    )
    rootGroup.add(coreCage)
    coreSourceGeo.dispose()

    // 3. HD Sculpted Inner Core Sphere (high-subdivision + clearcoat finish)
    const innerSolidGeo = new THREE.IcosahedronGeometry(0.82, 4)
    const innerSolidMat = new THREE.MeshPhysicalMaterial({
      color: 0x142b45,
      roughness: 0.2,
      metalness: 0.65,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    })
    const innerSolid = new THREE.Mesh(innerSolidGeo, innerSolidMat)
    rootGroup.add(innerSolid)

    // 4. HD Smooth Orbital Rings (high radial/tubular segments so curves never break up)
    const ringGeo1 = new THREE.TorusGeometry(2.3, 0.016, 24, 220)
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x142b45,
      roughness: 0.3,
      metalness: 0.55,
      transparent: true,
      opacity: 0.65,
    })
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1)
    ring1.rotation.x = Math.PI / 2.5
    ring1.rotation.y = Math.PI / 6
    rootGroup.add(ring1)

    const ringGeo2 = new THREE.TorusGeometry(2.58, 0.014, 24, 220)
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xff765e,
      emissive: 0xff765e,
      emissiveIntensity: 0.18,
      roughness: 0.3,
      metalness: 0.4,
      transparent: true,
      opacity: 0.85,
    })
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2)
    ring2.rotation.x = -Math.PI / 3.1
    ring2.rotation.y = -Math.PI / 4
    rootGroup.add(ring2)

    // 5. Crisp HD Orbital Particles
    const coralSprite = createCircleSprite('rgba(255, 118, 94, 1)')
    const particleCount = 110
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.0 + Math.random() * 0.85
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
    }

    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particlesMat = new THREE.PointsMaterial({
      map: coralSprite,
      size: 0.065,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    rootGroup.add(particles)

    // Studio Three-Point + Mouse-Responsive Lighting
    const ambient = new THREE.AmbientLight(0xf5f0e6, 1.05)
    scene.add(ambient)
    const hemiLight = new THREE.HemisphereLight(0xf5f0e6, 0x0d1d30, 0.85)
    scene.add(hemiLight)
    const keyLight = new THREE.PointLight(0xffffff, 28, 22)
    keyLight.position.set(3.2, 3.6, 5)
    scene.add(keyLight)
    const coralLight = new THREE.PointLight(0xff765e, 16, 18)
    coralLight.position.set(-3.5, -2.5, 4)
    scene.add(coralLight)

    const targetRot = { x: 0.14, y: 0.24 }
    const currentRot = { x: 0.14, y: 0.24 }
    const targetLight = { x: 3.2, y: 3.6 }
    let isDragging = false
    let prevPointer = { x: 0, y: 0 }
    let dragOffset = { x: 0, y: 0 }
    let pulseScale = 1

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1

      if (isDragging) {
        dragOffset.y += (e.clientX - prevPointer.x) * 0.008
        dragOffset.x += (e.clientY - prevPointer.y) * 0.008
        prevPointer = { x: e.clientX, y: e.clientY }
      }

      targetRot.x = ny * 0.42 + dragOffset.x
      targetRot.y = nx * 0.58 + dragOffset.y
      targetLight.x = nx * 4.5
      targetLight.y = -ny * 4.5
    }

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true
      pulseScale = 1.08
      prevPointer = { x: e.clientX, y: e.clientY }
    }

    const handlePointerUp = () => {
      isDragging = false
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    container.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointerup', handlePointerUp)

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = entry.contentRect.width
      const h = entry.contentRect.height
      if (w === 0 || h === 0) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(getHDScale())
      renderer.setSize(w, h, false)
    })
    resizeObserver.observe(container)

    let frameId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      currentRot.x += (targetRot.x - currentRot.x) * 0.055
      currentRot.y += (targetRot.y - currentRot.y) * 0.055
      pulseScale += (1 - pulseScale) * 0.08

      keyLight.position.x += (targetLight.x - keyLight.position.x) * 0.06
      keyLight.position.y += (targetLight.y - keyLight.position.y) * 0.06

      rootGroup.scale.setScalar(1.0 * pulseScale)
      rootGroup.rotation.x = currentRot.x + Math.sin(elapsed * 0.35) * 0.07
      rootGroup.rotation.y = currentRot.y + elapsed * 0.14

      coreCage.rotation.x = -elapsed * 0.38
      coreCage.rotation.y = -elapsed * 0.28
      ring1.rotation.z = elapsed * 0.16
      ring2.rotation.z = -elapsed * 0.13
      particles.rotation.y = elapsed * 0.05

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)

      outerStrutGeo.dispose()
      outerStrutMat.dispose()
      vertexNodeGeo.dispose()
      vertexMat.dispose()
      coreStrutGeo.dispose()
      coreStrutMat.dispose()
      innerSolidGeo.dispose()
      innerSolidMat.dispose()
      ringGeo1.dispose()
      ringMat1.dispose()
      ringGeo2.dispose()
      ringMat2.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      coralSprite.dispose()
      renderer.dispose()

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (!webglReady) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 rounded-full border border-[#142B45]/30 bg-gradient-to-br from-[#142B45]/10 to-[#FF765E]/15" />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D geometric visualization"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  )
}
