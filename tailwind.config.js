/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        mainBg: '#FCDABB',
        accent: '#785f45',
        card: '#FEF2E7',
        header: '#596e5c',
        btn: '#6a9885',
        btnHover: '#3c5a43',
      },
      fontFamily: {
        roboto: ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

