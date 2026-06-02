module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        neon: '0 0 60px rgba(56, 189, 248, 0.25)',
        glow: '0 0 20px rgba(236, 72, 153, 0.25)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(56, 189, 248, 0.18), transparent 40%), radial-gradient(circle at 20% 30%, rgba(236, 72, 153, 0.16), transparent 35%), linear-gradient(180deg, #050816 0%, #070c1f 100%)',
      },
    },
  },
  plugins: [],
};
