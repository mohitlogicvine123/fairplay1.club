/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors : {
        theme1:"#F26C20",
        theme2 : '#4caf50',
        theme3:"#b88831 ",
        darkbg: '#121212'

      },
      boxShadow: {
        'custom-gray': '0 0 5px 0 #989898',
      },
       backgroundImage: {
        'gradient-orange': 'linear-gradient(180deg, #F26C20 0, #F26C20)',
        'gradient-light': 'linear-gradient(0deg, #0a0a0a80 50%, #323232)',
        'gradient-black': 'linear-gradient(90deg,#686666 50%,#707070)',
      },
      keyframes: {
        crossing1: {
          '0%': { right: '100%', top: '30%' ,left : '0%'},
          '50%': { right: '0%', top: '30%' ,left : '100%'},
          '100%': { right: '100%', top: '30%' ,left : '0%'},
        },
        crossing2: {
          '0%': { left: '100%', top: '30%' ,right : '0%'},
          '50%': { left: '0%', top: '30%', right : '100%'},
          '100%': { left: '100%', top: '30%', right : '100%' },
        },
         blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
         enter: {
          "0%": { opacity: "0", transform: "translateY(-20px) scale(0.9)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        leave: {
          "0%": { opacity: "1", transform: "translateY(0) scale(1)" },
          "100%": { opacity: "0", transform: "translateY(-20px) scale(0.9)" },
        },
      },
      animation: {
        crossing1: 'crossing1 1.3s ease-in-out infinite',
        blink: 'blink 1s steps(2, start) infinite',
        enter: "enter 0.35s ease-out forwards",
        leave: "leave 0.35s ease-in forwards",
        crossing2: 'crossing2 1.3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}