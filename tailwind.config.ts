import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep Midnight Navy bookends (matches reference Hero CTA & Banner)
        obsidian: {
          950: '#060922',
          900: '#0B1033',
          850: '#101744',
          800: '#182157',
          700: '#263173',
        },
        // Clean crisp white & subtle lavender-ice surfaces
        alabaster: {
          50: '#FAFBFF',
          100: '#F4F6FD',
          200: '#EAEEFA',
          300: '#DCE2F2',
        },
        // Crisp high-contrast midnight-slate typography
        ink: {
          950: '#060922',
          900: '#0B1033',
          700: '#2C3454',
          600: '#4E5775',
          500: '#6A7390',
          400: '#8D96B0',
        },
        // Electric Violet / Indigo & Royal Blue accents (remaps legacy bronze classes cleanly!)
        bronze: {
          50: '#F3F0FF',
          100: '#E7E0FF',
          200: '#CFC4FF',
          400: '#7C5CFF',
          500: '#6D4AFF',
          600: '#5436E8',
          700: '#4226C7',
        },
        violetBrand: {
          50: '#F3F0FF',
          100: '#E7E0FF',
          400: '#7C5CFF',
          500: '#6D4AFF',
          600: '#5436E8',
        },
        navy: {
          950: '#060922',
          900: '#0B1033',
          850: '#101744',
          800: '#182157',
          700: '#263173',
        },
        royal: {
          500: '#2E6BE6',
          600: '#2556C9',
          700: '#1D44A6',
        },
        electric: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
        },
        coralAccent: {
          50: '#FFF4ED',
          500: '#F97316',
          600: '#EA580C',
        },
        silver: {
          100: '#F8FAFF',
          200: '#E2E7F5',
          300: '#C5CEE6',
          400: '#8D96B0',
          500: '#6A7390',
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
        card: '0 2px 6px rgba(11, 16, 51, 0.04), 0 12px 32px rgba(11, 16, 51, 0.06)',
        'card-hover': '0 6px 16px rgba(11, 16, 51, 0.07), 0 22px 44px rgba(109, 74, 255, 0.12)',
        floating: '0 14px 44px rgba(11, 16, 51, 0.08)',
        'glow-sm': '0 6px 20px rgba(109, 74, 255, 0.28)',
        'glow-md': '0 10px 30px rgba(109, 74, 255, 0.34)',
        'glow-lg': '0 20px 52px rgba(11, 16, 51, 0.22)',
        glass: '0 4px 20px rgba(11, 16, 51, 0.06)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(95deg, #6D4AFF 0%, #3B82F6 55%, #1E88C8 100%)',
        'cta-gradient': 'linear-gradient(125deg, #070B2A 0%, #0E1648 55%, #132166 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
