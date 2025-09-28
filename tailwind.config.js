/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        '2xl': '1.25rem',
      },
      keyframes: {
        'aura-breathe': {
          '0%': { transform: 'scale(1)', filter: 'blur(0px)' },
          '50%': { transform: 'scale(1.02)', filter: 'blur(1px)' },
          '100%': { transform: 'scale(1)', filter: 'blur(0px)' },
        },
      },
      animation: {
        'aura-breathe': 'aura-breathe 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};