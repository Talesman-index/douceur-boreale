import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './app/**/*.{vue,js,ts,jsx,tsx}',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mellow: ['"Quicksand"', '"DM Sans"', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
        display: ['"Sora"', '"DM Sans"', 'sans-serif']
      },
      colors: {
        maison: {
          bg: 'var(--maison-bg)',
          ink: 'var(--maison-ink)',
          sand: 'var(--maison-sand)',
          muted: 'var(--maison-muted)'
        },
        douceur: {
          bg: 'var(--douceur-bg)',
          mist: 'var(--douceur-mist)',
          primary: 'var(--douceur-primary)',
          sky: 'var(--douceur-sky)',
          sage: 'var(--douceur-sage)',
          ink: 'var(--douceur-ink)',
          sand: 'var(--douceur-sand)'
        },
        saveurs: {
          bg: 'var(--saveurs-bg)',
          primary: 'var(--saveurs-primary)',
          accent: 'var(--saveurs-accent)',
          terracotta: 'var(--saveurs-terracotta)',
          leaf: 'var(--saveurs-leaf)',
          ink: 'var(--saveurs-ink)',
          sand: 'var(--saveurs-sand)'
        }
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-strong': 'cubic-bezier(0.77, 0, 0.175, 1)',
        'drawer': 'cubic-bezier(0.32, 0.72, 0, 1)'
      }
    }
  },
  plugins: []
}
