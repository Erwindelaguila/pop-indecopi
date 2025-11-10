import type { RouteObject } from 'react-router-dom'
import { HomePage, ResultsPage } from '@/features/search'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/results',
    element: <ResultsPage />,
  },
]

export const ROUTES = {
  home: '/',
  results: '/results',
} as const
