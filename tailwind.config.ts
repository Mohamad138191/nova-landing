import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0f',
        card: '#16161f',
        border: '#2a2a3a',
        accent: '#00d4aa',
        muted: '#6b6b80',
      },
    },
  },
  plugins: [],
}

export default config