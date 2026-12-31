import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { ROUTES } from '../../constants/company'
import { Footer } from './Footer'
import { Header } from './Header'

const OVERLAY_HERO_ROUTES = new Set<string>([
  ROUTES.home,
  ROUTES.walks,
  ROUTES.tours,
  ROUTES.ourStory,
  ROUTES.journal,
  ROUTES.destinationHampi,
  ROUTES.destinationCoorg,
  ROUTES.destinationBengaluru,
  ROUTES.destinationMysuru,
])

export function RootLayout() {
  const { pathname } = useLocation()
  const useOverlay = OVERLAY_HERO_ROUTES.has(pathname)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
    })
    lenisRef.current = lenis

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.destroy()
        lenisRef.current = null
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      motionQuery.removeEventListener('change', onMotionChange)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [pathname])

  const handleScrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0)
      return
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <div className="relative flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-cream bg-[radial-gradient(ellipse_at_top_right,#e0c79e45,transparent_50%),repeating-radial-gradient(ellipse_at_110%_20%,#987b4810_0_1px,transparent_1px_21px)] [perspective:2200px] isolate">
      <Header variant={useOverlay ? 'overlay' : 'solid'} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer onScrollToTop={handleScrollToTop} />
      <ScrollRestoration />
    </div>
  )
}
