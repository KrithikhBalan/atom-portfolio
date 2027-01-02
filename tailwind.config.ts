import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Pure Obsidian Black & Graphite matching official DOVA TECHNOLOGY logo
        obsidian: {
          950: '#050506',
          900: '#0A0A0C',
          850: '#121215',
          800: '#18181B',
          700: '#27272A',
        },
        // Architectural Pure White & Cool Neutral Zinc surfaces
        alabaster: {
          50: '#FAFAFA',
          100: '#F4F4F5',
          200: '#E4E4E7',
          300: '#D4D4D8',
        },
        // Crisp monochrome typography scale
        ink: {
          950: '#050506',
          900: '#0A0A0C',
          700: '#27272A',
          600: '#52525B',
          500: '#71717A',
          400: '#A1A1AA',
        },
        // Restrained graphite/steel aliases (zero loud neon/purple)
        bronze: {
          50: '#F4F4F5',
          100: '#E4E4E7',
          200: '#D4D4D8',
          400: '#71717A',
          500: '#27272A',
          600: '#18181B',
          700: '#0A0A0C',
        },
        silver: {
          100: '#FAFAFA',
          200: '#E4E4E7',
          300: '#D4D4D8',
          400: '#A1A1AA',
          500: '#71717A',
        },
      },
      fontFamily: {
        heading: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.75rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(10, 10, 12, 0.04), 0 10px 28px rgba(10, 10, 12, 0.05)',
        'card-hover': '0 6px 16px rgba(10, 10, 12, 0.06), 0 18px 36px rgba(10, 10, 12, 0.09)',
        floating: '0 14px 40px rgba(10, 10, 12, 0.07)',
        'glow-sm': '0 6px 20px rgba(10, 10, 12, 0.16)',
        'glow-md': '0 10px 28px rgba(10, 10, 12, 0.2)',
        'glow-lg': '0 20px 48px rgba(10, 10, 12, 0.22)',
        glass: '0 4px 20px rgba(10, 10, 12, 0.05)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(95deg, #0A0A0C 0%, #3F3F46 100%)',
        'cta-gradient': 'linear-gradient(135deg, #0A0A0C 0%, #141418 55%, #232329 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
