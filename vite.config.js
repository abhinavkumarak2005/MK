import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// ─────────────────────────────────────────────────────
// Minimal inline React JSX plugin for Vite 8
// (replaces @vitejs/plugin-react when network is unavailable)
// Uses Vite's built-in esbuild transform for JSX → React.createElement
// ─────────────────────────────────────────────────────
function reactJsxPlugin() {
  return {
    name: 'vite-plugin-react-jsx',
    config() {
      return {
        esbuild: {
          jsx: 'automatic',
          jsxImportSource: 'react',
        },
        optimizeDeps: {
          include: ['react', 'react-dom', 'react/jsx-runtime'],
        },
      }
    },
  }
}

export default defineConfig({
  plugins: [
    reactJsxPlugin(),
    tailwindcss(),
  ],
  server: {
    port: 5173,
    open: true,
  },
})
