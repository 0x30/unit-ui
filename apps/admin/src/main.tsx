import { RouterProvider } from '@tanstack/react-router'
import { createApp } from '@unit/core'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { accents } from './accents.ts'
import type { access } from './access.ts'
import { locales } from './locales.ts'
import { routeTree } from './routeTree.gen.ts'
import { init } from './session.ts'
import { views } from './views.tsx'
import './app.css'

const { router } = createApp({
  name: { zh: '示例后台', en: 'Demo admin' },
  routeTree,
  init,
  signIn: '/login',
  locales,
  accents,
  views,
  basepath: import.meta.env.BASE_URL,
})

declare module '@unit/core' {
  interface Register {
    access: typeof access
    init: typeof init
    locales: typeof locales
  }
}

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
