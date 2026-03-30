/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium Dark Mode Color System
        dark: {
          bg: {
            primary: '#0f0f0f',
            secondary: '#121212',
          },
          surface: {
            100: '#1a1a1a',
            200: '#1e1e1e',
            300: '#1f1f1f',
          },
          elevated: {
            100: '#242424', // +3dp
            200: '#2a2a2a', // elevated elements
            300: '#2c2c2c', // +6dp modals
          },
          border: '#333333',
          text: {
            primary: '#ffffff',
            secondary: '#b3b3b3',
            tertiary: '#a0a0a0',
          },
        },
        accent: {
          blue: '#64B5F6',
          teal: '#4DD0E1',
          purple: '#B388FF',
        },
      },
      boxShadow: {
        'elevation-1': '0px 2px 8px rgba(0, 0, 0, 0.4)',
        'elevation-2': '0px 4px 12px rgba(0, 0, 0, 0.45)',
        'elevation-3': '0px 4px 20px rgba(0, 0, 0, 0.5)',
        'elevation-4': '0px 8px 24px rgba(0, 0, 0, 0.55)',
        'glow-blue': '0 0 20px rgba(100, 181, 246, 0.3)',
        'glow-teal': '0 0 20px rgba(77, 208, 225, 0.3)',
        'glow-purple': '0 0 20px rgba(179, 136, 255, 0.3)',
      },
      backgroundImage: {
        'gradient-depth': 'linear-gradient(180deg, #404040 0%, #181818 100%)',
        'gradient-radial': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'gradient-hero': 'radial-gradient(ellipse at top, rgba(100, 181, 246, 0.15), transparent 50%), radial-gradient(ellipse at bottom, rgba(77, 208, 225, 0.1), transparent 50%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'spotlight': 'spotlight 2s ease .75s 1 forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        spotlight: {
          '0%': { opacity: '0', transform: 'translate(-72%, -62%) scale(0.5)' },
          '100%': { opacity: '1', transform: 'translate(-50%, -40%) scale(1)' },
        },
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [],
}
