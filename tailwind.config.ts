/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Une palette "Rose Bien-être"
        kine: {
          light: '#FFF5F7', // Fond de page ultra doux
          soft: '#FCE4EC', // Cartes et sections secondaires
          rose: '#F06292', // Boutons et accents (lisible)
          dark: '#880E4F', // Texte important / Titres
          nude: '#FAF3F0', // Alternative neutre pour les contrastes
        },
      },
      fontFamily: {
        // Une police sans-serif douce et moderne
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
