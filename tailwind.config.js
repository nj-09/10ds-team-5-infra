/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          blue: '#1d70b8',
          'blue-light': '#5694ca',
          'blue-dark': '#003078',
          black: '#0b0c0c',
          'grey-1': '#f3f2f1',
          'grey-2': '#505a5f',
          'grey-3': '#b1b4b6',
          white: '#ffffff',
          yellow: '#ffdd00',
          green: '#00703c',
          red: '#d4351c',
        }
      },
      fontFamily: {
        sans: ['GDS Transport', 'Arial', 'sans-serif'],
      }
    },
  },
  plugins: [],
}