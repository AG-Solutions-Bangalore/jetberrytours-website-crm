import { useEffect, useRef } from 'react'
import type { BufferGeometry, Material, NormalBufferAttributes } from 'three'
import { ButtonLink } from '../../../components/ui/Button'
import { ROUTES } from '../../../constants/company'

function createDialCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1024
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  const tau = Math.PI * 2
  ctx.translate(512, 512)
  ctx.fillStyle = '#082726'
  ctx.fillRect(-512, -512, 1024, 1024)
  ctx.strokeStyle = '#f1c885'

  for (const radius of [492, 480, 398, 326, 310, 165, 153, 100]) {
    ctx.beginPath()
    ctx.arc(0, 0, radius, 0, tau)
    ctx.stroke()
  }

  for (let j = 0; j < 120; j++) {
    ctx.lineWidth = j % 5 ? 2 : 5
    ctx.beginPath()
    ctx.moveTo(0, -475)
    ctx.lineTo(0, j % 5 ? -450 : -407)
    ctx.stroke()
    ctx.rotate(tau / 120)
  }

  for (const dir of 'NESW') {
    ctx.font = 'bold 62px Georgia'
    ctx.textAlign = 'center'
    ctx.fillStyle = '#f9d48a'
    ctx.fillText(dir, 0, -340)
    ctx.rotate(tau / 4)
  }

  for (let j = 0; j < 16; j++) {
    const tipY = j % 2 ? -198 : j % 4 ? -249 : -310
    for (const sideX of [-44, 44]) {
      ctx.fillStyle = sideX < 0 ? '#f5db9d' : '#996631'
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(sideX, -68)
      ctx.lineTo(0, tipY)
      ctx.fill()
    }
    ctx.rotate(tau / 16)
  }

  return canvas
}

function disposeMaterial(material: Material | Material[]) {
  if (Array.isArray(material)) {
    for (const item of material) item.dispose()
    return
  }
  material.dispose()
}

export function CompassDial() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    void (async () => {
      const THREE = await import('three')
      if (cancelled) return

      const dialCanvas = createDialCanvas()
      let renderer: InstanceType<typeof THREE.WebGLRenderer> | null = null

      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          preserveDrawingBuffer: true,
        })
      } catch {
        // Graceful 2D fallback when WebGL is unavailable
        dialCanvas.style.cssText =
          'width:min(420px,82vw);height:min(420px,82vw);border:14px ridge #d6a557;border-radius:50%;transform:perspective(800px) rotateX(26deg);margin-inline:auto;display:block;'
        el.append(dialCanvas)
        const onFallbackMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect()
          const deg = ((e.clientX - rect.left) / rect.width - 0.5) * 32
          dialCanvas.style.rotate = `${deg}deg`
        }
        el.addEventListener('pointermove', onFallbackMove)
        cleanup = () => {
          el.removeEventListener('pointermove', onFallbackMove)
          dialCanvas.remove()
        }
        return
      }

      renderer.setSize(990, 804, false)
      renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;'
      renderer.domElement.setAttribute('aria-hidden', 'true')
      el.append(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(36, 660 / 535, 0.1, 100)
      camera.position.z = 8.5

      const compassGroup = new THREE.Group()
      scene.add(compassGroup)

      const addMesh = (
        geo: BufferGeometry<NormalBufferAttributes>,
        mat: Material,
        z: number,
      ) => {
        const mesh = new THREE.Mesh(geo, mat)
        mesh.position.z = z
        compassGroup.add(mesh)
        return mesh
      }

      const gold = new THREE.MeshStandardMaterial({
        color: 0xe4aa51,
        metalness: 0.65,
        roughness: 0.29,
      })
      const brass = new THREE.MeshStandardMaterial({
        color: 0x885221,
        metalness: 0.48,
        roughness: 0.4,
      })

      const addRing = (radius: number, tube: number, z: number, mat: Material = gold) =>
        addMesh(new THREE.TorusGeometry(radius, tube, 18, 140), mat, z)

      const base = addMesh(new THREE.CylinderGeometry(2.26, 2.26, 0.39, 128), brass, -0.22)
      base.rotation.x = Math.PI / 2

      addRing(2.21, 0.105, -0.39)
      addRing(2.23, 0.088, 0.03)
      addRing(2.09, 0.04, 0.04)
      addRing(2.15, 0.03, 0.08)
      addRing(2.29, 0.018, -0.17)
      addRing(2.29, 0.019, -0.24)

      const texture = new THREE.CanvasTexture(dialCanvas)
      texture.colorSpace = THREE.SRGBColorSpace
      addMesh(
        new THREE.CircleGeometry(2.19, 150),
        new THREE.MeshBasicMaterial({ map: texture }),
        0.01,
      )

      const bail = addRing(0.31, 0.065, -0.14)
      bail.position.y = 2.52

      const needle = new THREE.Group()
      compassGroup.add(needle)
      for (let j = 0; j < 2; j++) {
        const mat = j ? gold : new THREE.MeshStandardMaterial({ color: 0xe74b20 })
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.17, 1.73, 4), mat)
        cone.position.set(0, j ? -0.85 : 0.85, 0.245)
        cone.rotation.z = j * Math.PI
        needle.add(cone)
      }
      addMesh(new THREE.SphereGeometry(0.18, 32, 16), gold, 0.28)

      scene.add(new THREE.HemisphereLight(0xfff6dc, 0x85603e, 2.15))
      for (const lightX of [-5, 4]) {
        const dirLight = new THREE.DirectionalLight(0xfff4d9, 3.6)
        dirLight.position.set(lightX, lightX < 0 ? 4 : -1, 4)
        scene.add(dirLight)
      }

      let frameId = 0
      let targetX = 0
      let targetY = 0
      let spin = 0
      let lastClientX: number | null = null

      const onPointerDown = (e: PointerEvent) => {
        lastClientX = e.clientX
      }

      const onPointerMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect()
        targetX = (e.clientX - rect.left) / rect.width - 0.5
        targetY = (e.clientY - rect.top) / rect.height - 0.5
        if (e.buttons > 0 || e.pointerType === 'touch') {
          if (lastClientX !== null) {
            spin += (e.clientX - lastClientX) * 0.012
          }
          lastClientX = e.clientX
        } else {
          lastClientX = null
        }
      }

      const onPointerUp = () => {
        lastClientX = null
      }

      const onPointerLeave = () => {
        targetX = 0
        targetY = 0
        lastClientX = null
      }

      el.addEventListener('pointerdown', onPointerDown)
      el.addEventListener('pointermove', onPointerMove)
      el.addEventListener('pointerup', onPointerUp)
      el.addEventListener('pointerleave', onPointerLeave)

      const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      const activeRenderer = renderer

      const draw = (time: number) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
          const u = reducedMotionQuery.matches ? 0 : time / 1200
          compassGroup.rotation.set(
            -0.62 + targetY * 0.9,
            0.16 + targetX,
            0.21 + spin + 0.08 * Math.sin(u),
          )
          needle.rotation.z = -0.76 + 0.23 * Math.sin(u * 1.5) - targetX
          activeRenderer.render(scene, camera)
        }
        frameId = requestAnimationFrame(draw)
      }

      draw(0)

      cleanup = () => {
        cancelAnimationFrame(frameId)
        el.removeEventListener('pointerdown', onPointerDown)
        el.removeEventListener('pointermove', onPointerMove)
        el.removeEventListener('pointerup', onPointerUp)
        el.removeEventListener('pointerleave', onPointerLeave)
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose()
            disposeMaterial(obj.material)
          }
        })
        texture.dispose()
        activeRenderer.dispose()
        activeRenderer.forceContextLoss()
        activeRenderer.domElement.remove()
      }
    })()

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return (
    <section
      aria-labelledby="compass-heading"
      className="relative overflow-hidden bg-[repeating-radial-gradient(ellipse_at_50%_71%,transparent_0_29px,#b4a6721a_30px_31px),radial-gradient(ellipse_at_center,#335f51,#062423_70%)] pt-[72px] pb-16 text-center text-[#fef4da] lg:min-h-[820px] lg:pb-0"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,6vw,5.4rem)] lg:min-h-[748px]">
        <div className="font-sans text-[12px] font-bold uppercase tracking-[2.1px] text-gold">
          Choose your pace
        </div>
        <h2
          id="compass-heading"
          className="mt-4 mb-6 font-serif text-[clamp(2.8rem,5.5vw,80px)] leading-[0.98] tracking-[-2px] text-[#fef4da]"
        >
          Where will you <i className="text-gold">turn?</i>
        </h2>

        <div className="relative mt-6 grid grid-cols-1 items-center gap-10 lg:mt-0 lg:block">
          <div className="order-2 text-left lg:absolute lg:top-[140px] lg:left-0 lg:w-[310px]">
            <div className="font-sans text-[12px] font-bold uppercase tracking-[2.1px] text-gold">
              01　 /　 ON FOOT
            </div>
            <h3 className="my-4 font-serif text-[clamp(2.4rem,4vw,55px)] leading-[1.05] tracking-[-1px] text-[#fef4da]">
              Walks
            </h3>
            <p className="mb-7 max-w-[310px] text-[#e4e5d8]">
              A few hours in the company of a local guide. Follow the scent of jasmine through
              Bengaluru.
            </p>
            <ButtonLink to={ROUTES.walks} variant="gold">
              Find a walk　 ↗
            </ButtonLink>
          </div>

          <div
            ref={containerRef}
            role="img"
            aria-label="Interactive 3D brass compass — drag to rotate"
            className="order-1 mx-auto aspect-[660/535] w-full max-w-[660px] cursor-grab touch-none [filter:drop-shadow(0_35px_20px_#02080891)] active:cursor-grabbing lg:absolute lg:top-[-8px] lg:left-1/2 lg:w-[660px] lg:-translate-x-1/2"
          />

          <div className="order-3 text-left lg:absolute lg:top-[140px] lg:right-0 lg:w-[310px] lg:text-right">
            <div className="font-sans text-[12px] font-bold uppercase tracking-[2.1px] text-gold">
              02　 /　 BY ROAD
            </div>
            <h3 className="my-4 font-serif text-[clamp(2.4rem,4vw,55px)] leading-[1.05] tracking-[-1px] text-[#fef4da]">
              Tours
            </h3>
            <p className="mb-7 max-w-[310px] text-[#e4e5d8] lg:ml-auto">
              A full day or a long weekend. Travel from royal courtyards to the coffee hills of
              Coorg.
            </p>
            <ButtonLink to={ROUTES.tours} variant="gold" className="lg:ml-auto">
              Find a tour　 ↗
            </ButtonLink>
          </div>
        </div>

        <div className="mt-10 font-sans text-[12px] font-bold uppercase tracking-[2.1px] text-gold lg:absolute lg:bottom-[36px] lg:left-0 lg:mt-0 lg:w-full">
          Drag to turn the compass
        </div>
      </div>
    </section>
  )
}
