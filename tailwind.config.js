/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6D6BEA',
        secondary: '#8B7CF7',
        accent: '#5FA8FF',
        background: '#F8F8FF',
        surface: '#FFFFFF',
        'text-primary': '#1F2937',
        'text-secondary': '#6B7280',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, #6D6BEA, #8B7CF7)',
        'gradient-hero': 'linear-gradient(135deg, #6D6BEA, #8B7CF7)',
        'gradient-section': 'linear-gradient(135deg, #F8F8FF, #EDEBFF)',
        'gradient-badge': 'linear-gradient(135deg, #6D6BEA, #8B7CF7)',
      },
      boxShadow: {
        'card': '0 2px 16px 0 rgba(109,107,234,0.07)',
        'card-hover': '0 8px 32px 0 rgba(109,107,234,0.13)',
        'pill': '0 4px 14px 0 rgba(109,107,234,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
}
