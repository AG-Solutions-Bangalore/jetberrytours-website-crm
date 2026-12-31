import { useEffect, useRef, useState } from 'react'
import type { Material, Object3D, Texture } from 'three'
import { ButtonLink } from '../../../components/ui/Button'
import { ROUTES } from '../../../constants/company'

const COMPASS_MODEL_URL = '/model/compass.glb'

const TARGET_PLACES = [
  { id: 'hampi', name: 'Hampi', lat: 15.335, lon: 76.46 },
  { id: 'coorg', name: 'Coorg', lat: 12.3375, lon: 75.8069 },
  { id: 'bengaluru', name: 'Bengaluru', lat: 12.9716, lon: 77.5946 },
  { id: 'mysuru', name: 'Mysuru', lat: 12.2958, lon: 76.6394 },
] as const

const CARDINALS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const

function toRad(deg: number) {
  return (deg * Math.PI) / 180
}

function toDeg(rad: number) {
  return (rad * 180) / Math.PI
}

function bearingDegrees(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const phi1 = toRad(lat1)
  const phi2 = toRad(lat2)
  const dLon = toRad(lon2 - lon1)
  const y = Math.sin(dLon) * Math.cos(phi2)
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLon)
  return (toDeg(Math.atan2(y, x)) + 360) % 360
}

function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function cardinalFromDeg(deg: number): string {
  return CARDINALS[Math.round(deg / 45) % 8]
}

function shortestAngleTarget(current: number, desired: number): number {
  const delta = ((desired - current + Math.PI * 3) % (Math.PI * 2)) - Math.PI
  return current + delta
}

function disposeMaterial(material: Material | Material[]) {
  const list = Array.isArray(material) ? material : [material]
  for (const item of list) {
    const mat = item as Material & {
      map?: Texture | null
      roughnessMap?: Texture | null
      metalnessMap?: Texture | null
      normalMap?: Texture | null
    }
    mat.map?.dispose()
    mat.roughnessMap?.dispose()
    mat.metalnessMap?.dispose()
    mat.normalMap?.dispose()
    item.dispose()
  }
}

type OrientationEventWithWebkit = DeviceOrientationEvent & {
  webkitCompassHeading?: number
}

type OrientationConstructorWithPermission = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>
}

interface Coords {
  lat: number
  lon: number
}

export function CompassDial() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [liveActive, setLiveActive] = useState(false)
  const [loadingLoc, setLoadingLoc] = useState(false)
  const [coords, setCoords] = useState<Coords | null>(null)
  const [headingDeg, setHeadingDeg] = useState<number | null>(null)
  const [targetId, setTargetId] = useState<(typeof TARGET_PLACES)[number]['id']>('hampi')
  const [statusError, setStatusError] = useState<string | null>(null)

  const liveRef = useRef<{
    active: boolean
    bearingDeg: number | null
    headingDeg: number | null
  }>({ active: false, bearingDeg: null, headingDeg: null })

  const selectedTarget = TARGET_PLACES.find((p) => p.id === targetId) ?? TARGET_PLACES[0]
  const bearing = coords
    ? bearingDegrees(coords.lat, coords.lon, selectedTarget.lat, selectedTarget.lon)
    : null
  const distance = coords
    ? distanceKm(coords.lat, coords.lon, selectedTarget.lat, selectedTarget.lon)
    : null

  useEffect(() => {
    liveRef.current = {
      active: liveActive,
      bearingDeg: bearing,
      headingDeg,
    }
  }, [liveActive, bearing, headingDeg])

  // Subscribe to device magnetometer / compass heading only when live mode is active
  useEffect(() => {
    if (!liveActive) return

    const onOrientation = (e: Event) => {
      const event = e as OrientationEventWithWebkit
      if (typeof event.webkitCompassHeading === 'number' && !Number.isNaN(event.webkitCompassHeading)) {
        setHeadingDeg((event.webkitCompassHeading + 360) % 360)
        return
      }
      if (typeof event.alpha === 'number' && !Number.isNaN(event.alpha)) {
        // Convert CCW alpha from North into CW compass heading
        setHeadingDeg((360 - event.alpha) % 360)
      }
    }

    const useAbsolute = 'ondeviceorientationabsolute' in window
    const eventName = useAbsolute ? 'deviceorientationabsolute' : 'deviceorientation'
    window.addEventListener(eventName, onOrientation)
    return () => {
      window.removeEventListener(eventName, onOrientation)
    }
  }, [liveActive])

  const enableRealCompass = async () => {
    setStatusError(null)
    if (!('geolocation' in navigator)) {
      setStatusError('Location is not supported in this browser.')
      return
    }

    setLoadingLoc(true)

    // Request iOS 13+ magnetometer permission inside the user click gesture when available
    try {
      const OrientCtor = window.DeviceOrientationEvent as OrientationConstructorWithPermission | undefined
      if (OrientCtor && typeof OrientCtor.requestPermission === 'function') {
        await OrientCtor.requestPermission().catch(() => 'denied')
      }
    } catch {
      // Continue with GPS bearing even if device sensor permission is unavailable
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        })
        setLiveActive(true)
        setLoadingLoc(false)
      },
      (err) => {
        setLoadingLoc(false)
        setStatusError(
          err.code === err.PERMISSION_DENIED
            ? 'Location access was denied. Enable it in browser settings to point to Karnataka.'
            : 'Could not determine your location right now.',
        )
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    )
  }

  const stopRealCompass = () => {
    setLiveActive(false)
    setHeadingDeg(null)
    setStatusError(null)
  }

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    void (async () => {
      const [THREE, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/loaders/GLTFLoader.js'),
        import('three/examples/jsm/environments/RoomEnvironment.js'),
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
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 0.88
      renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;'
      renderer.domElement.setAttribute('aria-hidden', 'true')
      el.append(renderer.domElement)

      const scene = new THREE.Scene()
      const pmrem = new THREE.PMREMGenerator(renderer)
      const roomEnv = new RoomEnvironment()
      const envRT = pmrem.fromScene(roomEnv, 0.04)
      scene.environment = envRT.texture
      scene.environmentIntensity = 0.52
      roomEnv.dispose()
      pmrem.dispose()

      const camera = new THREE.PerspectiveCamera(36, 660 / 535, 0.1, 100)
      camera.position.z = 9.7

      const pivot = new THREE.Group()
      scene.add(pivot)

      scene.add(new THREE.HemisphereLight(0xffe9bf, 0x0e1f1c, 0.34))

      const keyLight = new THREE.DirectionalLight(0xffde9e, 2.0)
      keyLight.position.set(-5.5, 6, 5)
      scene.add(keyLight)

      const rimLight = new THREE.DirectionalLight(0x88c4b8, 0.85)
      rimLight.position.set(5, -3, 3.5)
      scene.add(rimLight)

      const cursorLight = new THREE.PointLight(0xffcf78, 12, 16, 2)
      cursorLight.position.set(0, 1.5, 4.2)
      scene.add(cursorLight)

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
          envRT.dispose()
          renderer.dispose()
          renderer.forceContextLoss()
          renderer.domElement.remove()
          return
        }

        gltf.scene.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return
          const mat = obj.material as InstanceType<typeof THREE.MeshStandardMaterial>
          switch (mat.name) {
            case 'BrushedGoldBrass':
              mat.color.setHex(0xb5863d)
              mat.metalness = 0.92
              mat.roughness = 0.36
              mat.envMapIntensity = 0.85
              break
            case 'AgedBronzeBrass':
              mat.color.setHex(0x634423)
              mat.metalness = 0.88
              mat.roughness = 0.44
              mat.envMapIntensity = 0.72
              break
            case 'EnamelDialFace':
              mat.roughness = 0.62
              mat.metalness = 0.05
              mat.envMapIntensity = 0.2
              break
            case 'NorthNeedleEnamel':
              mat.color.setHex(0xb32d17)
              mat.metalness = 0.34
              mat.roughness = 0.26
              mat.envMapIntensity = 0.65
              break
            case 'RubyJewel':
              mat.color.setHex(0x780f1e)
              mat.roughness = 0.1
              mat.envMapIntensity = 0.9
              break
            case 'CrystalGlass':
              disposeMaterial(mat)
              obj.material = new THREE.MeshPhysicalMaterial({
                color: 0x051817,
                transparent: true,
                opacity: 0.05,
                roughness: 0.03,
                metalness: 0.0,
                clearcoat: 1.0,
                clearcoatRoughness: 0.025,
                reflectivity: 0.95,
                envMapIntensity: 0.78,
                depthWrite: false,
              })
              break
          }
        })

        loadedRoot = gltf.scene
        needle = gltf.scene.getObjectByName('Needle') ?? null
        pivot.add(gltf.scene)
      } catch (err) {
        console.error(`Failed to load ${COMPASS_MODEL_URL}:`, err)
        envRT.dispose()
        renderer.dispose()
        renderer.forceContextLoss()
        renderer.domElement.remove()
        return
      }

      let frameId = 0
      let lastTime = performance.now()
      let isHovering = false
      let isDragging = false
      let targetX = 0
      let targetY = 0
      let spinTarget = 0
      let spinMomentum = 0
      let lastClientX: number | null = null
      let lastDragTime = 0

      const spring = {
        tiltX: { value: 0, velocity: 0 },
        tiltY: { value: 0, velocity: 0 },
        spin: { value: 0, velocity: 0 },
        needle: { value: -0.32, velocity: 0 },
        scale: { value: 1, velocity: 0 },
        lightX: { value: -1.5, velocity: 0 },
        lightY: { value: 1.8, velocity: 0 },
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

      const updateNormalized = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect()
        targetX = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5))
        targetY = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5))
      }

      const onPointerEnter = (e: PointerEvent) => {
        isHovering = true
        updateNormalized(e)
      }

      const onPointerDown = (e: PointerEvent) => {
        isHovering = true
        isDragging = true
        spinMomentum = 0
        lastClientX = e.clientX
        lastDragTime = performance.now()
        try {
          el.setPointerCapture(e.pointerId)
        } catch {
          // Ignore if capture is unsupported
        }
        updateNormalized(e)
      }

      const onPointerMove = (e: PointerEvent) => {
        isHovering = true
        updateNormalized(e)
        if (isDragging || e.pointerType === 'touch') {
          const now = performance.now()
          if (lastClientX !== null) {
            const dx = e.clientX - lastClientX
            const dtMs = Math.max(8, now - lastDragTime)
            spinTarget += dx * 0.014
            spinMomentum = (dx / dtMs) * 0.22
          }
          lastClientX = e.clientX
          lastDragTime = now
        }
      }

      const onPointerUp = (e: PointerEvent) => {
        if (!isDragging) return
        isDragging = false
        lastClientX = null
        try {
          el.releasePointerCapture(e.pointerId)
        } catch {
          // Ignore
        }
      }

      const onPointerLeave = () => {
        if (isDragging) return
        isHovering = false
        targetX = 0
        targetY = 0
        lastClientX = null
      }

      const onDoubleClick = () => {
        spinTarget = 0
        spinMomentum = 0
        spring.needle.velocity += 7.5
      }

      el.addEventListener('pointerenter', onPointerEnter)
      el.addEventListener('pointerdown', onPointerDown)
      el.addEventListener('pointermove', onPointerMove)
      el.addEventListener('pointerup', onPointerUp)
      el.addEventListener('pointercancel', onPointerUp)
      el.addEventListener('pointerleave', onPointerLeave)
      el.addEventListener('dblclick', onDoubleClick)

      const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

      const draw = (time: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (time - lastTime) / 1000))
        lastTime = time

        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
          const u = reducedMotionQuery.matches ? 0 : time / 1200
          const live = liveRef.current

          if (!isDragging && Math.abs(spinMomentum) > 0.0005) {
            spinTarget += spinMomentum
            spinMomentum *= Math.exp(-4.2 * dt)
          }

          // When live mode is active: dial tracks device heading (if sensor present), needle points straight to real bearing
          const desiredSpin =
            live.active && live.headingDeg !== null && !isDragging
              ? shortestAngleTarget(spring.spin.value, toRad(live.headingDeg))
              : spinTarget

          const desiredNeedle =
            live.active && live.bearingDeg !== null
              ? shortestAngleTarget(spring.needle.value, -toRad(live.bearingDeg))
              : -0.32 - spinTarget - targetX * 0.55

          const ambientSpin = live.active ? 0 : 0.06 * Math.sin(u)
          const ambientNeedle = live.active ? 0 : 0.08 * Math.sin(u * 1.4)

          if (reducedMotionQuery.matches) {
            spring.tiltX.value = targetX
            spring.tiltY.value = targetY
            spring.spin.value = desiredSpin
            spring.needle.value = desiredNeedle
            spring.scale.value = 1
          } else {
            const tiltStiffness = isHovering ? 150 : 95
            const tiltDamping = isHovering ? 15 : 6.8
            const scaleTarget = isHovering ? 1.04 : 1

            stepSpring(spring.tiltX, targetX, tiltStiffness, tiltDamping, dt)
            stepSpring(spring.tiltY, targetY, tiltStiffness, tiltDamping, dt)
            stepSpring(spring.spin, desiredSpin, live.active && live.headingDeg !== null ? 80 : 110, 7.8, dt)
            stepSpring(
              spring.needle,
              desiredNeedle,
              live.active ? 72 : isHovering ? 65 : 46,
              live.active ? 6.2 : isHovering ? 5.2 : 3.2,
              dt,
            )
            stepSpring(spring.scale, scaleTarget, 160, 11, dt)
            stepSpring(spring.lightX, isHovering ? targetX * 8 : -1.8, 90, 9, dt)
            stepSpring(spring.lightY, isHovering ? -targetY * 7 : 2.1, 90, 9, dt)
          }

          cursorLight.position.set(spring.lightX.value, spring.lightY.value, 4.2)
          pivot.rotation.set(
            -0.58 + spring.tiltY.value * 0.85,
            0.14 + spring.tiltX.value * 0.95,
            (live.active ? 0 : 0.14) + spring.spin.value + ambientSpin,
          )
          pivot.scale.setScalar(spring.scale.value)
          if (needle) {
            needle.rotation.z = spring.needle.value + ambientNeedle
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
        el.removeEventListener('pointercancel', onPointerUp)
        el.removeEventListener('pointerleave', onPointerLeave)
        el.removeEventListener('dblclick', onDoubleClick)
        loadedRoot?.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose()
            disposeMaterial(obj.material)
          }
        })
        envRT.dispose()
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
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#335f51,#062423_70%)] pt-14 pb-14 text-center text-[#fef4da] sm:pt-[72px] sm:pb-16 lg:pb-14"
    >
      <div
        aria-hidden="true"
        className="animate-atlas-bg-breathe pointer-events-none absolute inset-0 origin-[50%_71%] bg-[repeating-radial-gradient(ellipse_at_50%_71%,transparent_0_29px,#b4a6721a_30px_31px)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(1rem,5vw,5.4rem)]">
        <div className="font-sans text-[12px] font-bold uppercase tracking-[2.1px] text-gold">
          Choose your pace
        </div>
        <h2
          id="compass-heading"
          className="mt-4 mb-4 font-serif text-[clamp(2.4rem,5.5vw,80px)] leading-[0.98] tracking-[-1.5px] text-[#fef4da] sm:mb-6 sm:tracking-[-2px]"
        >
          Where will you <i className="text-gold">turn?</i>
        </h2>

        <div className="mt-4 grid grid-cols-2 items-center gap-4 sm:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(460px,560px)_minmax(0,1fr)] xl:gap-6">
          <div className="order-2 text-center sm:col-span-1 sm:text-left xl:order-1">
            <div className="font-sans text-[10.5px] font-bold uppercase tracking-[1.8px] text-gold sm:text-[12px] sm:tracking-[2.1px]">
              01　 /　 ON FOOT
            </div>
            <h3 className="my-2 font-serif text-[30px] leading-[1.05] tracking-[-0.8px] text-[#fef4da] sm:my-4 sm:text-[clamp(2.2rem,4vw,55px)] sm:tracking-[-1px]">
              Walks
            </h3>
            <p className="mb-7 hidden max-w-[310px] text-[#e4e5d8] sm:block">
              A few hours in the company of a local guide. Follow the scent of jasmine through
              Bengaluru.
            </p>
            <ButtonLink to={ROUTES.walks} variant="gold" size="responsive" className="w-full sm:w-auto">
              Find a walk ↗
            </ButtonLink>
          </div>

          <div
            ref={containerRef}
            role="img"
            aria-label="Interactive 3D antique brass compass — move to glint, drag to spin, double-click to reset North, or enable your real location"
            className="order-1 col-span-2 mx-auto aspect-[660/535] w-full max-w-[360px] cursor-grab touch-none [filter:drop-shadow(0_35px_24px_#010606b0)] active:cursor-grabbing sm:max-w-[540px] xl:order-2 xl:col-span-1 xl:max-w-[600px]"
          />

          <div className="order-3 text-center sm:col-span-1 sm:text-right xl:order-3">
            <div className="font-sans text-[10.5px] font-bold uppercase tracking-[1.8px] text-gold sm:text-[12px] sm:tracking-[2.1px]">
              02　 /　 BY ROAD
            </div>
            <h3 className="my-2 font-serif text-[30px] leading-[1.05] tracking-[-0.8px] text-[#fef4da] sm:my-4 sm:text-[clamp(2.2rem,4vw,55px)] sm:tracking-[-1px]">
              Tours
            </h3>
            <p className="mb-7 hidden max-w-[310px] text-[#e4e5d8] sm:ml-auto sm:block">
              A full day or a long weekend. Travel from royal courtyards to the coffee hills of
              Coorg.
            </p>
            <ButtonLink to={ROUTES.tours} variant="gold" size="responsive" className="w-full sm:ml-auto sm:w-auto">
              Find a tour ↗
            </ButtonLink>
          </div>
        </div>

        {/* Real-location compass controls in normal flow — never overlaps the compass */}
        <div className="mt-8 flex flex-col items-center gap-3 sm:mt-10">
          {!liveActive ? (
            <>
              <button
                type="button"
                onClick={enableRealCompass}
                disabled={loadingLoc}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/55 bg-transparent px-5 py-2.5 font-sans text-[12px] font-bold uppercase tracking-[1.8px] text-gold backdrop-blur-sm transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:border-terracotta-hover hover:bg-terracotta-hover hover:text-white disabled:cursor-wait disabled:opacity-70"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 2V5M12 19V22M2 12H5M19 12H22" />
                  <circle cx="12" cy="12" r="2.5" fill="currentColor" />
                </svg>
                <span>{loadingLoc ? 'Locating…' : 'Use my location'}</span>
              </button>
              <div className="hidden font-sans text-[11px] font-bold uppercase tracking-[2.1px] text-gold/80 sm:block">
                Drag to spin　 ·　 Double-click to reset North
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
                {TARGET_PLACES.map((place) => {
                  const active = place.id === targetId
                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() => setTargetId(place.id)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[1.2px] transition-all duration-300 sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[1.6px] ${
                        active
                          ? 'bg-[linear-gradient(155deg,#ffedbd,#edb567)] text-[#312214] motion-safe:hover:-translate-y-0.5'
                          : 'border border-gold/40 bg-transparent text-cream-light hover:border-terracotta-hover hover:bg-terracotta-hover hover:text-white'
                      }`}
                    >
                      {place.name}
                    </button>
                  )
                })}
                <button
                  type="button"
                  onClick={stopRealCompass}
                  className="cursor-pointer rounded-full border border-white/30 bg-transparent px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[1.2px] text-cream-light/85 transition-colors hover:border-terracotta-hover hover:bg-terracotta-hover hover:text-white sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[1.6px]"
                >
                  Stop
                </button>
              </div>
              {bearing !== null && distance !== null && (
                <div className="font-sans text-[12px] tracking-[1.8px] text-gold uppercase">
                  <b>{selectedTarget.name}</b>　 ·　 {Math.round(bearing)}° {cardinalFromDeg(bearing)}　 ·　{' '}
                  {distance < 1 ? '< 1' : Math.round(distance).toLocaleString()} km away
                  <span className="ml-2 text-cream-light/70">
                    ({headingDeg !== null ? 'Live sensor' : 'From North'})
                  </span>
                </div>
              )}
            </div>
          )}

          {statusError && (
            <p className="m-0 max-w-md text-[13px] text-[#f7c6b0]" role="status">
              {statusError}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
