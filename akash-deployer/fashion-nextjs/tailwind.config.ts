import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#cd431d',
        'primary-hover': '#b33a19',
        'background-light': '#FDFBF7',
        'background-dark': '#211511',
        'surface': '#F4EDE6',
        'surface-dark': '#2c1e19',
        'text-main': '#4A4238',
        'text-muted': '#8C8275',
        'accent': '#D4C5B0',
      },
      fontFamily: {
        display: ['var(--font-noto-serif)', 'serif'],
        body: ['var(--font-nunito-sans)', 'sans-serif'],
      },
      borderRadius: {
        'DEFAULT': '1rem',
        'lg': '1.5rem',
        'xl': '2rem',
        '2xl': '2.5rem',
        'full': '9999px',
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(205, 67, 29, 0.15)',
      },
      backgroundImage: {
        'grain': "url('data:image/svg+xml,%3Csvg viewBox=\\'0 0 200 200\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cfilter id=\\'noiseFilter\\'%3E%3CfeTurbulence type=\\'fractalNoise\\' baseFrequency=\\'0.65\\' numOctaves=\\'3\\' stitchTiles=\\'stitch\\'/%3E%3C/filter%3E%3Crect width=\\'100%25\\' height=\\'100%25\\' filter=\\'url(%23noiseFilter)\\' opacity=\\'0.03\\'/%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [],
}
export default config
