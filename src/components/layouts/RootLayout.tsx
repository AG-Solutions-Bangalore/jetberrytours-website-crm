import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { ROUTES } from '../../constants/company'
import { Footer } from './Footer'
import { Header } from './Header'

export function RootLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === ROUTES.home

  return (
    <div className="atlas-shell flex min-h-screen flex-col">
      <Header variant={isHome ? 'overlay' : 'solid'} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
