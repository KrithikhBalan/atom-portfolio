import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#080705',
          900: '#0B0907',
          850: '#120F0A',
          800: '#1B160F',
          700: '#2A2115',
        },
        royal: {
          500: '#D99B26',
          600: '#B47B14',
          700: '#8F5E0C',
        },
        electric: {
          400: '#FDE68A',
          500: '#F5C451',
          600: '#D99B26',
        },
        cyanAccent: {
          400: '#FEF3C7',
          500: '#F5D076',
          600: '#D99B26',
        },
        silver: {
          100: '#FAF8F5',
          200: '#EDE7DC',
          300: '#D6CCBC',
          400: '#A89B87',
          500: '#786B59',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(245, 196, 81, 0.25)',
        'glow-md': '0 0 36px rgba(245, 208, 118, 0.30)',
        'glow-lg': '0 0 60px rgba(217, 155, 38, 0.35)',
        'glass': '0 8px 32px rgba(6, 5, 3, 0.5)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at 72% 45%, rgba(217, 155, 38, 0.18) 0%, rgba(11, 9, 7, 0.55) 60%, #0B0907 100%)',
        'brand-gradient': 'linear-gradient(90deg, #FDE68A 0%, #F5C451 45%, #D99B26 100%)',
        'cta-gradient':
          'linear-gradient(135deg, rgba(217, 155, 38, 0.22) 0%, rgba(14, 11, 8, 0.78) 55%, rgba(245, 208, 118, 0.16) 100%)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
