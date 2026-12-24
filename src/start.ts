import { createCsrfMiddleware, createMiddleware, createStart } from '@tanstack/react-start'
import { DEMO_ERROR } from './utils/demo'

const csrfMiddleware = createCsrfMiddleware({
  filter: (context) => context.handlerType === 'serverFn',
})

// Build produksi = demo publik tanpa login, jadi server function POST (tambah/ubah/hapus)
// ditolak. Jangan dilepas sebelum ada autentikasi di server. `pnpm dev` tetap bisa edit.
const demoReadOnlyMiddleware = createMiddleware({ type: 'function' }).server(({ next, method }) => {
  if (import.meta.env.PROD && method !== 'GET') {
    throw new Error(DEMO_ERROR)
  }
  return next()
})

export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware],
  functionMiddleware: [demoReadOnlyMiddleware],
}))
