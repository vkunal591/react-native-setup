/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        raleway: ['Raleway', 'sans-serif'],
        system: ['ui-sans-serif', 'system-ui'],
      },
      colors: {
        primary: '#0FC99F',
        'darkgreen-primary': 'rgb(7, 128, 123)',
        'yellow-primary': 'rgb(246, 187, 46)',
        'primary-green': 'rgb(10, 201, 10)',
        'red-primary': 'rgb(255, 62, 62)',
        'dark-primary': 'rgb(49, 49, 49)',
        secondary: 'rgb(102, 102, 102)',
      },
      backgroundImage: {
        'gradient-purple-orange': 'linear-gradient(to right, purple, orange)',
      },
    },
  },
  darkMode: 'class',
  plugins: [
    function ({
      addComponents
    }) {
      addComponents({
        '.raleway': {
          '@apply font-raleway font-bold': {},
        },
      });
    },
  ],
};