/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./App.{js,jsx,ts,tsx}",          // Para App.tsx
        "./app/**/*.{js,jsx,ts,tsx}",     // 👈 Escanea TODA la carpeta de expo-router
        "./components/**/*.{js,jsx,ts,tsx}", // Tus componentes reutilizables
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: '#030014',
                secondary: '#151312',
                light: {
                    100: '#D6C6FF',
                    200: '#A8B5DB',
                    300: '#9CA4AB',
                },
                dark: {
                    100: '#221f3d',
                    200: '#0f0d23',
                },
                accent: '#AB8BFF',
            }
        },
    },
    plugins: [],
};
