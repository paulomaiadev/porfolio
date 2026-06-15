/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          brand: {
            bg: '#0F172A',     // Slate 900
            card: '#1E293B',   // Slate 800
            text: '#F8FAFC',   // Slate 50
            accent: '#38BDF8', // Sky 400
            nest: '#E0234E',   // Vermelho NestJS
            python: '#3776AB'  // Azul Python
          }
        }
      },
    },
    plugins: [],
  }