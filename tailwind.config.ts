import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream:        '#FAF6EF',
        'warm-white': '#FFFFFF',
        linen:        '#F0E9DC',
        'linen-dark': '#E2D5C3',
        terra:        '#B85C38',
        'terra-light':'#D4794F',
        'terra-pale': '#F2DDD3',
        sage:         '#6B8F71',
        'sage-light': '#C8DBC9',
        charcoal:     '#1C1812',
        ink:          '#2E261B',
        muted:        '#8A7D6E',
        border:       '#DDD3C4',
        gold:         '#B8964A',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body:    ['var(--font-dm-sans)', 'sans-serif'],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        grain: {
          '0%':  { backgroundPosition: '0 0' },
          '25%': { backgroundPosition: '-30px 20px' },
          '50%': { backgroundPosition: '15px -10px' },
          '75%': { backgroundPosition: '-20px -25px' },
        },
      },
      animation: {
        ticker:  'ticker 28s linear infinite',
        marquee: 'ticker 22s linear infinite',
        fadeUp:  'fadeUp 0.8s cubic-bezier(0.25,0.46,0.45,0.94) forwards',
        grain:   'grain 0.4s steps(1) infinite',
      },
    },
  },
  plugins: [],
}

export default config
