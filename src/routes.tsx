import { createBrowserRouter, Navigate } from 'react-router'
import { RootLayout } from './components/layouts/RootLayout'
import { ROUTES } from './constants/company'
import { HomePage } from './modules/home'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: ROUTES.home,
        element: <HomePage />,
      },
      {
        path: '*',
        element: <Navigate to={ROUTES.home} replace />,
      },
    ],
  },
])
