/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // These match the design tokens defined in your CyborgLanding file
                cyberCyan: "#00ffe7",
                cyberLime: "#b8ff57",
                cyberDark: "#050505",
            },
        },
    },
    plugins: [],
}