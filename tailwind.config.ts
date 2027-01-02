import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm Jet Black bookends (pairs naturally with Cream & Orange)
        obsidian: {
          950: '#090908',
          900: '#111110',
          850: '#181715',
          800: '#22201D',
          700: '#332F2A',
        },
        // Warm Architectural Cream surfaces
        alabaster: {
          50: '#FCF9F2',
          100: '#F6F1E7',
          200: '#ECE5D5',
          300: '#DDD3C0',
        },
        // Crisp Espresso-Charcoal ink scale
        ink: {
          950: '#090908',
          900: '#111110',
          700: '#2E2A25',
          600: '#4B463F',
          500: '#70685D',
          400: '#9A9184',
        },
        // Signature Studio Orange accent
        bronze: {
          50: '#FFF4ED',
          100: '#FFE6D5',
          200: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        },
        silver: {
          100: '#FCF9F2',
          200: '#ECE5D5',
          300: '#D4CBBA',
          400: '#9A9184',
          500: '#70685D',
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
        card: '0 1px 2px rgba(17, 17, 16, 0.04), 0 10px 28px rgba(17, 17, 16, 0.06)',
        'card-hover': '0 8px 22px rgba(17, 17, 16, 0.08), 0 20px 40px rgba(234, 88, 12, 0.12)',
        floating: '0 14px 40px rgba(17, 17, 16, 0.08)',
        'glow-sm': '0 6px 20px rgba(234, 88, 12, 0.28)',
        'glow-md': '0 10px 28px rgba(234, 88, 12, 0.32)',
        'glow-lg': '0 20px 48px rgba(17, 17, 16, 0.24)',
        glass: '0 4px 20px rgba(17, 17, 16, 0.06)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(95deg, #EA580C 0%, #F97316 55%, #FB923C 100%)',
        'cta-gradient': 'linear-gradient(135deg, #0E0E0D 0%, #171614 58%, #261C15 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
