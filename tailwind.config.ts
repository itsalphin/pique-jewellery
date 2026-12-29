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
        black: {
          DEFAULT: '#0A0A0A',
          pure: '#000000',
        },
        charcoal: {
          DEFAULT: '#1A1A1A',
          mid: '#252525',
          light: '#3A3A3A',
          subtle: '#4A4A4A',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8C967',
          dark: '#9A7A2E',
          pale: '#F0E4B8',
          muted: '#B8943A',
          deep: '#75591A', // gold text on the light sections: 5.4 to 1 or better
        },
        ivory: {
          DEFAULT: '#FAF8F3',
          warm: '#F0EAD6',
          deep: '#E8DFC8',
        },
        silver: {
          DEFAULT: '#C8C8C8',
          light: '#E8E8E8',
          dark: '#909090',
        },
        // Collection palettes
        whisper: {
          DEFAULT: '#E8DFC8',
          light: '#FAF8F3',
          muted: '#C9B98A',
          text: '#6F6147', // was #9A8B6C, 3.1 to 1 on ivory
        },
        chronicle: {
          DEFAULT: '#C9A84C',
          light: '#E8C967',
          muted: '#9A7A2E',
          text: '#E8C967',
        },
        odyssey: {
          DEFAULT: '#B8C4D4',
          light: '#D4DCE8',
          muted: '#8A96A8',
          text: '#D4DCE8',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.35em',
        luxury: '0.25em',
        editorial: '0.15em',
        wide: '0.1em',
      },
      fontSize: {
        'display-2xl': ['clamp(4.5rem, 10vw, 10rem)', { lineHeight: '0.9', letterSpacing: '-0.03em' }],
        'display-xl': ['clamp(3.5rem, 7vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 5vw, 5.5rem)', { lineHeight: '1', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.005em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.25, 0, 0, 1)',
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1000': '1000ms',
        '1200': '1200ms',
      },
      animation: {
        'shimmer': 'shimmer 3s linear infinite',
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.25, 0, 0, 1) forwards',
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.25, 0, 0, 1) forwards',
        'line-draw': 'lineDraw 1s cubic-bezier(0.25, 0, 0, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        lineDraw: {
          '0%': { transform: 'scaleX(0)', transformOrigin: 'left' },
          '100%': { transform: 'scaleX(1)', transformOrigin: 'left' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #9A7A2E 0%, #C9A84C 30%, #E8C967 50%, #C9A84C 70%, #9A7A2E 100%)',
        'gold-shimmer': 'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.3) 50%, transparent 100%)',
        'hero-overlay': 'linear-gradient(to right, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 50%, rgba(10,10,10,0.2) 100%)',
        'card-overlay': 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.4) 40%, transparent 100%)',
      },
      boxShadow: {
        'gold': '0 0 40px rgba(201,168,76,0.15)',
        'gold-sm': '0 0 20px rgba(201,168,76,0.1)',
        'luxury': '0 32px 80px rgba(0,0,0,0.3)',
        'product': '0 8px 40px rgba(0,0,0,0.12)',
      },
      aspectRatio: {
        'product': '3/4',
        'editorial': '4/5',
        'wide': '16/9',
        'square': '1/1',
      },
      maxWidth: {
        'brand': '1440px',
        'reading': '680px',
        'hero': '900px',
      },
    },
  },
  plugins: [],
}

export default config
