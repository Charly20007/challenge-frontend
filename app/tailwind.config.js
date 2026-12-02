/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // La app usa siempre tema claro; 'class' evita que NativeWind siga el modo del sistema
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Valores tomados del Figma de la prueba
        ink: {
          950: '#030817',
          900: '#060F26',
          800: '#0D1A3A',
          700: '#2B3247',
          500: '#5B6275',
          400: '#8A90A0',
          300: '#B4B9C5',
          200: '#D9DCE3',
          100: '#E6E8EC',
          50: '#F5F6F8',
        },
        mint: {
          700: '#1A9E82',
          600: '#2CC4A2',
          500: '#62E1C4',
          300: '#A8EEDD',
          100: '#E3FAF4',
        },
        field: '#E9EAEC',
        info: { 100: '#E3EEFF', 700: '#1E3A8A' },
        warn: { 100: '#FFF1E6', 700: '#B4531F' },
        danger: { 600: '#E5484D', 100: '#FDECEC' },
      },
      borderRadius: {
        field: '8px',
      },
    },
  },
  plugins: [],
}
