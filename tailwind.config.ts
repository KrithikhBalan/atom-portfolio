import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#09111F',
          900: '#0F172A',
          850: '#162238',
          800: '#1E293B',
          700: '#334155',
        },
        alabaster: {
          50: '#FAFBFD',
          100: '#F4F6F9',
          200: '#EBF0F5',
          300: '#DDE4EC',
        },
        ink: {
          950: '#0A0F1C',
          900: '#0F172A',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
          400: '#94A3B8',
        },
        bronze: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          400: '#3B82F6',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
        },
        // Semantic aliases mapped cleanly to unified Deep Navy & Corporate Royal Blue
        navy: {
          950: '#09111F',
          900: '#0F172A',
          850: '#162238',
          800: '#1E293B',
          700: '#334155',
        },
        royal: {
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
        },
        electric: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#1D4ED8',
        },
        cyanAccent: {
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
        },
        silver: {
          100: '#F8FAFC',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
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
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.05)',
        'card-hover': '0 4px 12px rgba(15, 23, 42, 0.06), 0 18px 36px rgba(29, 78, 216, 0.09)',
        'glow-sm': '0 4px 18px rgba(29, 78, 216, 0.22)',
        'glow-md': '0 8px 28px rgba(29, 78, 216, 0.26)',
        'glow-lg': '0 16px 48px rgba(15, 23, 42, 0.18)',
        glass: '0 4px 20px rgba(15, 23, 42, 0.06)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(95deg, #0F172A 0%, #1D4ED8 60%, #2563EB 100%)',
        'cta-gradient': 'linear-gradient(135deg, #0F172A 0%, #162238 55%, #1E3A8A 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
