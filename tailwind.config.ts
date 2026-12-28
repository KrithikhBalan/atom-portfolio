import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm black-marble obsidian bookends (matches Hero entrance columns)
        obsidian: {
          950: '#0E0B08',
          900: '#16130E',
          850: '#1E1A13',
          800: '#2A241B',
          700: '#3E3629',
        },
        // Warm travertine / sandstone light corporate surfaces (replaces harsh cold white!)
        alabaster: {
          50: '#FCF9F2',
          100: '#F2ECE0',
          200: '#EAE2D2',
          300: '#DCD1BC',
        },
        // Deep espresso-charcoal ink for warm high-trust readability
        ink: {
          950: '#120F0B',
          900: '#1C1812',
          700: '#3A332A',
          600: '#4F473C',
          500: '#6C6253',
          400: '#8D8270',
        },
        // Burnished antique bronze & champagne gold accents
        bronze: {
          50: '#F9F2E2',
          100: '#F1E2C1',
          200: '#E2C68A',
          400: '#D9A438',
          500: '#BA8520',
          600: '#946611',
          700: '#724D0A',
        },
        // Legacy aliases synced to the warm architectural palette
        navy: {
          950: '#0E0B08',
          900: '#16130E',
          850: '#1E1A13',
          800: '#2A241B',
          700: '#3E3629',
        },
        royal: {
          500: '#BA8520',
          600: '#946611',
          700: '#724D0A',
        },
        electric: {
          400: '#F2CC74',
          500: '#D9A438',
          600: '#BA8520',
        },
        cyanAccent: {
          400: '#F9E6B8',
          500: '#E6BF67',
          600: '#BA8520',
        },
        silver: {
          100: '#FBF8F1',
          200: '#EAE2D2',
          300: '#CEC3AF',
          400: '#8D8270',
          500: '#6C6253',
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
        card: '0 1px 2px rgba(28, 24, 18, 0.05), 0 8px 24px rgba(28, 24, 18, 0.05)',
        'card-hover': '0 4px 12px rgba(28, 24, 18, 0.07), 0 18px 36px rgba(148, 102, 17, 0.11)',
        'glow-sm': '0 4px 18px rgba(186, 133, 32, 0.24)',
        'glow-md': '0 8px 28px rgba(186, 133, 32, 0.28)',
        'glow-lg': '0 18px 50px rgba(20, 16, 11, 0.26)',
        glass: '0 4px 20px rgba(28, 24, 18, 0.06)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(95deg, #F2CC74 0%, #D9A438 55%, #BA8520 100%)',
        'cta-gradient': 'linear-gradient(135deg, #1A1610 0%, #14110C 58%, #281F12 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
