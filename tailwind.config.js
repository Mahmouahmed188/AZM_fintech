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
        primary: '#9C4C9D',
        'primary-light': '#B86BB9',
        'primary-dark': '#7A3B7B',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #9C4C9D 0%, #7A3B7B 100%)',
        'gradient-light': 'linear-gradient(135deg, #9C4C9D 0%, #B86BB9 100%)',
        'radial-gradient': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.rtl-safe': {
          '@media (direction: rtl)': {
            transform: 'scaleX(-1)',
          },
        },
        '.text-align-start': {
          'text-align': 'start',
        },
        '.text-align-end': {
          'text-align': 'end',
        },
      }
      addUtilities(newUtilities)
    },
  ],
}