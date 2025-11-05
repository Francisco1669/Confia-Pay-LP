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
                'brand-green': '#00A987', // Para CTAs principais, acentos
                'brand-blue': '#005073',  // Para textos importantes, fundos escuros
                'gray-light': '#F0F2F5', // Para fundos de seção
                'gray-dark': '#333333',   // Para texto principal
                'navbar-bg': 'rgba(255, 255, 255, 0.8)', // Fundo da navbar com leve transparência
            },
            backdropBlur: {
                'lg': '12px',
            },
            fontFamily: {
                'montserrat': ['var(--font-montserrat)', 'sans-serif'],
                'nunito': ['var(--font-nunito)', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
            },
        },
    },
    plugins: [],
} 