import { useEffect, useRef } from 'react'
import type { Material, Object3D, Texture } from 'three'
import { ButtonLink } from '../../../components/ui/Button'
import { ROUTES } from '../../../constants/company'

const COMPASS_MODEL_URL = '/model/compass.glb'

function disposeMaterial(material: Material | Material[]) {
  const list = Array.isArray(material) ? material : [material]
  for (const item of list) {
    const maybeTextured = item as Material & { map?: Texture | null }
    maybeTextured.map?.dispose()
    item.dispose()
  }
}

export function CompassDial() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    void (async () => {
      const [THREE, { GLTFLoader }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/loaders/GLTFLoader.js'),
      ])
      if (cancelled) return

      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          preserveDrawingBuffer: true,
        })
      } catch {
        return
      }

      renderer.setSize(990, 804, false)
      renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;'
      renderer.domElement.setAttribute('aria-hidden', 'true')
      el.append(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(36, 660 / 535, 0.1, 100)
      camera.position.z = 8.5

      const pivot = new THREE.Group()
      scene.add(pivot)

      scene.add(new THREE.HemisphereLight(0xfff6dc, 0x85603e, 2.15))
      for (const lightX of [-5, 4]) {
        const dirLight = new THREE.DirectionalLight(0xfff4d9, 3.6)
        dirLight.position.set(lightX, lightX < 0 ? 4 : -1, 4)
        scene.add(dirLight)
      }

      const loader = new GLTFLoader()
      let needle: Object3D | null = null
      let loadedRoot: Object3D | null = null

      try {
        const gltf = await loader.loadAsync(COMPASS_MODEL_URL)
        if (cancelled) {
          gltf.scene.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
              obj.geometry.dispose()
              disposeMaterial(obj.material)
            }
          })
          renderer.dispose()
          renderer.forceContextLoss()
          renderer.domElement.remove()
          return
        }
        loadedRoot = gltf.scene
        needle = gltf.scene.getObjectByName('Needle') ?? null
        pivot.add(gltf.scene)
      } catch (err) {
        console.error(`Failed to load ${COMPASS_MODEL_URL}:`, err)
        renderer.dispose()
        renderer.forceContextLoss()
        renderer.domElement.remove()
        return
      }

      let frameId = 0
      let lastTime = performance.now()
      let isHovering = false
      let targetX = 0
      let targetY = 0
      let spinTarget = 0
      let lastClientX: number | null = null

      // Damped harmonic spring state for silky enter, drag, and elastic exit settle
      const spring = {
        tiltX: { value: 0, velocity: 0 },
        tiltY: { value: 0, velocity: 0 },
        spin: { value: 0, velocity: 0 },
        needle: { value: 0, velocity: 0 },
        scale: { value: 1, velocity: 0 },
      }

      const stepSpring = (
        state: { value: number; velocity: number },
        target: number,
        stiffness: number,
        damping: number,
        dt: number,
      ) => {
        const force = (target - state.value) * stiffness
        state.velocity += force * dt
        state.velocity *= Math.exp(-damping * dt)
        state.value += state.velocity * dt
      }

      const onPointerEnter = (e: PointerEvent) => {
        isHovering = true
        const rect = el.getBoundingClientRect()
        targetX = (e.clientX - rect.left) / rect.width - 0.5
        targetY = (e.clientY - rect.top) / rect.height - 0.5
      }

      const onPointerDown = (e: PointerEvent) => {
        isHovering = true
        lastClientX = e.clientX
      }

      const onPointerMove = (e: PointerEvent) => {
        isHovering = true
        const rect = el.getBoundingClientRect()
        targetX = (e.clientX - rect.left) / rect.width - 0.5
        targetY = (e.clientY - rect.top) / rect.height - 0.5
        if (e.buttons > 0 || e.pointerType === 'touch') {
          if (lastClientX !== null) {
            spinTarget += (e.clientX - lastClientX) * 0.015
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
        isHovering = false
        targetX = 0
        targetY = 0
        lastClientX = null
      }

      el.addEventListener('pointerenter', onPointerEnter)
      el.addEventListener('pointerdown', onPointerDown)
      el.addEventListener('pointermove', onPointerMove)
      el.addEventListener('pointerup', onPointerUp)
      el.addEventListener('pointerleave', onPointerLeave)

      const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

      const draw = (time: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (time - lastTime) / 1000))
        lastTime = time

        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
          if (reducedMotionQuery.matches) {
            spring.tiltX.value = targetX
            spring.tiltY.value = targetY
            spring.spin.value = spinTarget
            spring.needle.value = -targetX
            spring.scale.value = 1
          } else {
            // Snappier weighted tracking on hover, softer elastic spring settle on exit
            const tiltStiffness = isHovering ? 150 : 95
            const tiltDamping = isHovering ? 15 : 6.8
            const scaleTarget = isHovering ? 1.045 : 1

            stepSpring(spring.tiltX, targetX, tiltStiffness, tiltDamping, dt)
            stepSpring(spring.tiltY, targetY, tiltStiffness, tiltDamping, dt)
            stepSpring(spring.spin, spinTarget, 110, 7.5, dt)
            stepSpring(spring.needle, -targetX, isHovering ? 140 : 75, isHovering ? 10 : 4.2, dt)
            stepSpring(spring.scale, scaleTarget, 160, 11, dt)
          }

          const u = reducedMotionQuery.matches ? 0 : time / 1200
          pivot.rotation.set(
            -0.62 + spring.tiltY.value * 0.9,
            0.16 + spring.tiltX.value,
            0.21 + spring.spin.value + 0.08 * Math.sin(u),
          )
          pivot.scale.setScalar(spring.scale.value)
          if (needle) {
            needle.rotation.z = -0.76 + 0.23 * Math.sin(u * 1.5) + spring.needle.value
          }
          renderer.render(scene, camera)
        }
        frameId = requestAnimationFrame(draw)
      }

      draw(performance.now())

      cleanup = () => {
        cancelAnimationFrame(frameId)
        el.removeEventListener('pointerenter', onPointerEnter)
        el.removeEventListener('pointerdown', onPointerDown)
        el.removeEventListener('pointermove', onPointerMove)
        el.removeEventListener('pointerup', onPointerUp)
        el.removeEventListener('pointerleave', onPointerLeave)
        loadedRoot?.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose()
            disposeMaterial(obj.material)
          }
        })
        renderer.dispose()
        renderer.forceContextLoss()
        renderer.domElement.remove()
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
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#335f51,#062423_70%)] pt-[72px] pb-16 text-center text-[#fef4da] lg:min-h-[820px] lg:pb-0"
    >
      {/* Animate the existing repeating compass ripple rings */}
      <div
        aria-hidden="true"
        className="animate-atlas-bg-breathe pointer-events-none absolute inset-0 origin-[50%_71%] bg-[repeating-radial-gradient(ellipse_at_50%_71%,transparent_0_29px,#b4a6721a_30px_31px)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,6vw,5.4rem)] lg:min-h-[748px]">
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
