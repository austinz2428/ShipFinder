/** @type {import('tailwindcss').Config} */
// The interface is styled in src/index.css. Tailwind only supplies the colour swatches
// named in data files (ship model categories, chart symbols).
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [],
}
