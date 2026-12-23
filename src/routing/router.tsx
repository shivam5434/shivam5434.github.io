import { createBrowserRouter } from 'react-router'
import SiteLayout from '@/components/layout/SiteLayout'
import DetailPage from '@/pages/DetailPage'
import Home from '@/pages/Home'
import { pageIds } from './pages'

export const router = createBrowserRouter([{
  path: '/',
  Component: SiteLayout,
  children: [
    { index: true, Component: Home },
    ...pageIds.map(page => ({ path: page, element: <DetailPage page={page} /> })),
    { path: '*', Component: DetailPage },
  ],
}], { basename: import.meta.env.BASE_URL })
