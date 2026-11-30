/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        sf: 'var(--sf)',
        tx: 'var(--tx)',
        mu: 'var(--mu)',
        ac: 'var(--ac)',
        act: 'var(--act)',
        bd: 'var(--bd)',
      },
    },
  },
  plugins: [],
}
