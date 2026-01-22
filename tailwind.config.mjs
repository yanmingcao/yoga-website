/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Primary - Sage Green
        primary: {
          DEFAULT: '#8B9A7D',
          50: '#F2F4F0',
          100: '#E5E9E1',
          200: '#CBD3C3',
          300: '#B1BDA5',
          400: '#97A787',
          500: '#8B9A7D',
          600: '#6F7B63',
          700: '#535C4A',
          800: '#373D31',
          900: '#1B1E19'
        },
        // Secondary - Soft Lavender
        secondary: {
          DEFAULT: '#B8A9C9',
          50: '#F7F5F9',
          100: '#EFEBF3',
          200: '#DFD7E7',
          300: '#CFC3DB',
          400: '#BFAFCF',
          500: '#B8A9C9',
          600: '#9687A1',
          700: '#706579',
          800: '#4A4351',
          900: '#252129'
        },
        // Neutrals
        neutral: {
          light: '#F5F5F0',
          warm: '#E8E4DE',
          white: '#FFFFFF'
        },
        // Text colors
        text: {
          primary: '#2D3436',
          secondary: '#636E72'
        },
        // Platform-specific colors
        platform: {
          youtube: '#FF0000',
          bilibili: '#00A1D6',
          xiaohongshu: '#FF2442'
        }
      },
      fontFamily: {
        sans: [
          'Noto Sans SC',
          '-apple-system',
          'BlinkMacSystemFont',
          'PingFang SC',
          'Microsoft YaHei',
          'sans-serif'
        ]
      },
      fontSize: {
        hero: ['3rem', { lineHeight: '1.2', fontWeight: '700' }],
        h1: ['2.25rem', { lineHeight: '1.3', fontWeight: '600' }],
        h2: ['1.875rem', { lineHeight: '1.4', fontWeight: '600' }],
        h3: ['1.5rem', { lineHeight: '1.5', fontWeight: '500' }],
        body: ['1rem', { lineHeight: '1.75' }],
        small: ['0.875rem', { lineHeight: '1.5' }]
      },
      spacing: {
        section: '5rem',
        'section-sm': '3rem'
      },
      borderRadius: {
        card: '1rem'
      },
      boxShadow: {
        card: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)'
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'bounce-gentle': 'bounceGentle 2s infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    }
  },
  plugins: []
};
