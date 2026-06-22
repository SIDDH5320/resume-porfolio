/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Real Billie template tokens
        ink: '#0f0e0e', // near-black background (rgb 15,14,14)
        paper: '#ffffff', // pure white text
        muted: '#9a9a98', // secondary text
        accent: '#0099ff', // electric blue (rgb 0,153,255)
        cream: '#ffd98e', // warm secondary highlight
        light: '#f2f3f6', // light section background
        line: 'rgba(255,255,255,0.12)',
      },
      fontFamily: {
        // Switzer is Billie's typeface (loaded from Fontshare)
        sans: ['Switzer', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Switzer', 'Inter', 'sans-serif'],
      },
      maxWidth: {
        content: '1280px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 30s) linear infinite',
        'marquee-reverse': 'marquee-reverse var(--marquee-duration, 30s) linear infinite',
      },
    },
  },
  plugins: [],
}
