// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ['./index.html', './src/**/*.{js,jsx}'],
//   theme: {
//     extend: {
//       colors: {
//         rose: '#C98291',
//         blush: '#F5E6E9',
//         burgundy: '#642D42',
//         cream: '#FFF9F5',
//         beige: '#EDE2D8',
//         charcoal: '#29252A',
//         gold: '#C5A46D',
//       },
//       fontFamily: {
//         serif: ['"Playfair Display Variable"', 'Georgia', 'serif'],
//         sans: ['"DM Sans Variable"', 'system-ui', 'sans-serif'],
//       },
//       boxShadow: { soft: '0 24px 60px -32px rgba(100,45,66,.35)' },
//     },
//   },
// }
/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        white: v('white'),
        cream: v('cream'),
        blush: v('blush'),
        beige: v('beige'),
        charcoal: v('charcoal'),
        burgundy: v('burgundy'),
        rose: v('rose'),
        gold: v('gold'),
        wine: v('wine'),
        night: v('night'),
        paper: v('paper'),
      },
      fontFamily: {
        serif: ['"Playfair Display Variable"', 'Georgia', 'serif'],
        sans: ['"DM Sans Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: { soft: '0 24px 60px -32px rgb(var(--shadow) / var(--shadow-a))' },
    },
  },
}