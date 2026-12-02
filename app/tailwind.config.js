/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // La app usa siempre tema claro; 'class' evita que NativeWind siga el modo del sistema
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#030817',
          900: '#060F26',
          800: '#0D1A3A',
          700: '#1B2A52',
          500: '#4B5878',
          300: '#A3ABBF',
          100: '#E6E9F0',
          50: '#F4F6FA',
        },
        mint: {
          600: '#00B89D',
          500: '#00E3C2',
          300: '#7AF2DF',
          100: '#D9FBF5',
        },
        danger: { 600: '#D92D4B', 100: '#FDE7EB' },
        warning: { 500: '#F5A524' },
      },
    },
  },
  plugins: [],
}
