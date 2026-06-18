/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        airbnb: '#FF385C',
        airbnbDark: '#D70466',
        airbnbLight: '#E31C5F',
        dark: '#222222',
        lightGray: '#F7F7F7',
        borderGray: '#DDDDDD',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'airbnb': '0 3px 12px 0 rgba(0,0,0,0.1)',
        'airbnb-hover': '0 6px 16px 0 rgba(0,0,0,0.12)',
      }
    },
  },
  plugins: [],
}
