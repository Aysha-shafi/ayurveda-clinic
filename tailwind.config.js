// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#CDE7B0', // pista green
        deepgreen: '#375221', // earthy green tone
      },
    },
  },
  plugins: [],
};
