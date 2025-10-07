import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0b0f19',
        panel: '#111826',
        line: '#1f2a44',
        text: '#e7eef7',
        accent: '#7dd3fc'
      }
    },
  },
  plugins: [],
}

export default config

