/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors : {
        theme0 : '#C4932F',
        theme1:"white",
        theme2 : '#E8D58B',
        theme3:"#b88831 ",
        lightblack: '#212529'

      },
      boxShadow: {
        'custom-gray': '0 0 5px 0 #989898',
      },
       backgroundImage: {
        'gradient-gold': 'linear-gradient(94deg, #b6842d, #ebda8d 55%, #b7862f)',
        'gradient-blue-hover': 'linear-gradient(#0f2462, #1a3da6)',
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