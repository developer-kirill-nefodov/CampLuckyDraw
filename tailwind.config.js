module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Baloo 2"', 'Comic Sans MS', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-22px)' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 40px 10px rgba(250, 204, 21, 0.55)' },
          '50%': { boxShadow: '0 0 90px 30px rgba(250, 204, 21, 0.9)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
      },
      animation: {
        floaty: 'floaty 7s ease-in-out infinite',
        'spin-slow': 'spinSlow 26s linear infinite',
        'glow-pulse': 'glowPulse 1.8s ease-in-out infinite',
        twinkle: 'twinkle 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
