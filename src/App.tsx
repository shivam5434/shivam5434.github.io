import { RouterProvider } from 'react-router'
import { router } from './routing/router'

export default function App() {
  return <RouterProvider router={router} />
}
