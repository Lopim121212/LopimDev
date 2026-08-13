/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#08080A',
        deep: '#0E0E12',
        surface: {
          DEFAULT: '#16161C',
          2: '#1E1E26',
        },
        line: '#2A2A34',
        text: {
          DEFAULT: '#F2F2F5',
          dim: '#8A8A96',
        },
        glow: '#FFFFFF',
        violet: {
          DEFAULT: '#8B3FA8',
          hi: '#B45CD9',
        },
        orange: {
          DEFAULT: '#E8622C',
        },
      },
      borderRadius: {
        card: '14px',
        ctl: '10px',
        pill: '999px',
      },
      fontFamily: {
        display: ['"Clash Display"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Satoshi', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 20px 60px -20px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.12)',
        'glass-hover':
          '0 30px 80px -24px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.18)',
        'glow-violet': '0 24px 70px -28px rgba(180,92,217,0.75)',
        'glow-white': '0 24px 70px -30px rgba(255,255,255,0.35)',
      },
      backdropBlur: {
        glass: '18px',
      },
      maxWidth: {
        shell: '1240px',
      },
      keyframes: {
        // stan spoczynkowy = pelna widocznosc, zeby przy prefers-reduced-motion
        // (animacja zatrzymana na klatce koncowej) sparkle nie zostal przygaszony
        'sparkle-pulse': {
          '0%, 100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
          '50%': { opacity: '0.45', transform: 'scale(0.86) rotate(45deg)' },
        },
        'drift': {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-14px,0)' },
        },
        'marquee-slow': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '160px 160px' },
        },
      },
      animation: {
        'sparkle-pulse': 'sparkle-pulse 3.2s ease-in-out infinite',
        drift: 'drift 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
