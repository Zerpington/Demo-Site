import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'

const el = document.getElementById('app')
if (el?.dataset.page) {
  createInertiaApp({
    resolve: (name) => {
      const pages = import.meta.glob('../pages/**/*.jsx', { eager: true })
      return pages[`../pages/${name}.jsx`]
    },
    setup({ el, App, props }) {
      createRoot(el).render(<App {...props} />)
    },
  })
}
