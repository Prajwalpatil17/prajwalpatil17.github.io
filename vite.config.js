import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'fs'
import { join } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      // GitHub Pages serves 404.html for unknown paths, so copying index.html
      // lets React Router handle deep links like /projects on refresh.
      name: 'copy-404',
      closeBundle() {
        const dist = join(__dirname, 'dist')
        copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
      },
    },
  ],
  // '/' works for a <username>.github.io repo. For a project repo
  // (e.g. github.com/<user>/portfolio) change this to '/portfolio/'.
  base: '/',
})
