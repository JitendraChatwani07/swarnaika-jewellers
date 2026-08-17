/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        burgundy: '#5A1725',
        wine: '#7A2435',
        champagne: '#C9A45C',
        softgold: '#D8BD7A',
        ivory: '#FFFDF8',
        cream: '#F8F3EA',
        beige: '#EDE3D4',
        charcoal: '#272322',
        mutedbrown: '#6B625D'
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Montserrat', 'sans-serif']
      }
    }
  },
  plugins: []
}
