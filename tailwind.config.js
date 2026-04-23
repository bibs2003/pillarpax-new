/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F9F9F7',
        'cream-deep': '#F1F1EC',
        navy: '#0A192F',
        'navy-soft': '#12243D',
        emerald: '#10B981',
        'emerald-deep': '#0E9E6F'
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      letterSpacing: {
        institutional: '0.22em'
      },
      maxWidth: {
        'institutional': '1440px'
      }
    }
  },
  plugins: []
}
