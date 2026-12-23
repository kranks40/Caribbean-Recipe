import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'ocean-teal': {
          50: '#E1F5EE',
          100: '#9FE1CB',
          200: '#5DCAA5',
          300: '#35B88A',
          400: '#1D9E75',
          500: '#177E5D',
          600: '#0F6E56',
          700: '#0B5443',
          800: '#084035',
          900: '#04342C',
        },
        'coral-reef': {
          50: '#FAECE7',
          100: '#F5C4B3',
          200: '#F0997B',
          300: '#E87553',
          400: '#D85A30',
          500: '#C04828',
          600: '#993C1D',
          700: '#762F17',
          800: '#582411',
          900: '#4A1B0C',
        },
        'rum-amber': {
          50: '#FAEEDA',
          100: '#F5D9AD',
          200: '#EF9F27',
          300: '#E8871A',
          400: '#BA7517',
          500: '#965F13',
          600: '#854F0B',
          700: '#633806',
          800: '#4A2A04',
          900: '#412402',
        },
        'plantain-green': {
          50: '#EAF3DE',
          100: '#C0DD97',
          200: '#97C459',
          300: '#7AAD38',
          400: '#639922',
          500: '#4F7A1C',
          600: '#3B6D11',
          700: '#2D530D',
          800: '#27500A',
          900: '#173404',
        },
        charcoal: {
          DEFAULT: '#3D3D3D',
          light: '#5E5E5E',
          dark: '#2C2C2C',
        },
        sand: {
          DEFAULT: '#EFEFEF',
          light: '#F5F5F5',
          dark: '#D1D1D1',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        ui: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw, 5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.25' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
        'focus': '0 0 0 2px #1D9E75, 0 0 0 4px white',
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config