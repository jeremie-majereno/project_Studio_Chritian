/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'nastia-black': '#0D0D0D',
          'nastia-white': '#FFFFFF',
          'nastia-cream': '#F5F0E8',
          'nastia-gold': '#C9A84C',
          'nastia-gold-dark': '#8B7355',
          'nastia-gray-soft': '#EDEAE4',
          'nastia-text-muted': '#7A7570',
        },
        fontFamily: {
          'heading': ['"Cormorant Garamond"', 'serif'],
          'body': ['"Nunito Sans"', 'sans-serif'],
        },
        letterSpacing: {
          'eyebrow': '0.2em',
          'logo': '0.3em',
        },
        transitionTimingFunction: {
          'page-reveal': 'cubic-bezier(0.76, 0, 0.24, 1)',
        },
      },
    },
    plugins: [],
  }
