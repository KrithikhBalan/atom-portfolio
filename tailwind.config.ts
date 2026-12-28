import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#0B0A08',
          900: '#11100D',
          850: '#171511',
          800: '#211E18',
          700: '#332E24',
        },
        alabaster: {
          50: '#FCFBFA',
          100: '#F7F5F0',
          200: '#EFEBE2',
          300: '#E5DFD3',
        },
        ink: {
          950: '#0E0D0B',
          900: '#141311',
          700: '#38352F',
          600: '#524E46',
          500: '#6D685E',
          400: '#8E887B',
        },
        bronze: {
          50: '#FBF7EE',
          100: '#F5ECDA',
          200: '#E9D6AC',
          400: '#D9A438',
          500: '#B5841F',
          600: '#8C6310',
          700: '#6B4A0A',
        },
        // Legacy semantic aliases kept for smooth transition across secondary views
        navy: {
          950: '#0B0A08',
          900: '#11100D',
          850: '#171511',
          800: '#211E18',
          700: '#332E24',
        },
        royal: {
          500: '#B5841F',
          600: '#8C6310',
          700: '#6B4A0A',
        },
        electric: {
          400: '#F0C665',
          500: '#D9A438',
          600: '#B5841F',
        },
        cyanAccent: {
          400: '#F7E3B0',
          500: '#E6BF67',
          600: '#B5841F',
        },
        silver: {
          100: '#FAF8F4',
          200: '#E7E2D8',
          300: '#C9C2B6',
          400: '#8E887B',
          500: '#6D685E',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.75rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(20, 19, 17, 0.04), 0 8px 24px rgba(20, 19, 17, 0.05)',
        'card-hover': '0 4px 10px rgba(20, 19, 17, 0.05), 0 18px 40px rgba(20, 19, 17, 0.09)',
        'glow-sm': '0 4px 18px rgba(181, 132, 31, 0.22)',
        'glow-md': '0 8px 28px rgba(181, 132, 31, 0.26)',
        'glow-lg': '0 16px 48px rgba(20, 19, 17, 0.22)',
        glass: '0 4px 20px rgba(20, 19, 17, 0.06)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(95deg, #F0C665 0%, #D9A438 55%, #B5841F 100%)',
        'cta-gradient': 'linear-gradient(135deg, #171511 0%, #11100D 58%, #221C12 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
