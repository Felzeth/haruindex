import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Config } from 'tailwindcss'

const root = path.dirname(fileURLToPath(import.meta.url))

export default {
  content: [path.join(root, 'index.html'), path.join(root, 'src/**/*.{ts,tsx}')],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
