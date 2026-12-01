/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/renderer/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'takwed': {
          'green': {
            DEFAULT: '#87c059',
            light: '#a8d978',
            dark: '#6fa041',
            50: '#f6faf1',
            100: '#e8f5dd',
            200: '#d4ecbe',
            300: '#b8df95',
            400: '#9ccf6f',
            500: '#87c059',
            600: '#6fa041',
            700: '#587d35',
            800: '#47632d',
            900: '#3b5327',
          },
          'blue': {
            DEFAULT: '#0984b2',
            light: '#3ba3c7',
            dark: '#146375',
            50: '#f0f9fc',
            100: '#e0f2f8',
            200: '#bae5f1',
            300: '#7dd0e7',
            400: '#39b7d6',
            500: '#0984b2',
            600: '#0a7ba0',
            700: '#0d6482',
            800: '#10536b',
            900: '#12455a',
          },
        }
      },
      backgroundImage: {
        'takwed-gradient': 'linear-gradient(135deg, #87c059 0%, #0984b2 100%)',
        'takwed-gradient-hover': 'linear-gradient(135deg, #6fa041 0%, #146375 100%)',
        'takwed-gradient-light': 'linear-gradient(135deg, #a8d978 0%, #3ba3c7 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%)',
      },
      fontFamily: {
        'sans': ['Thmanyah Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'display': ['Thmanyah Sans', 'sans-serif'],
      },
      boxShadow: {
        'takwed': '0 10px 40px rgba(135, 192, 89, 0.2)',
        'takwed-lg': '0 20px 60px rgba(135, 192, 89, 0.3)',
        'inner-lg': 'inset 0 2px 10px 0 rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
