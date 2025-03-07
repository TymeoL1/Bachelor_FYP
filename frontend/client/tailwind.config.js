module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        fadeInOnce: "fadeIn 2s ease-in-out forwards",
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        }
      },
      animationDelay: {
        '0': '0s',
        '1000': '1s',
        '2000': '2s',
        '4000': '4s',
      }
    },
  },
  plugins: [
    function({ addUtilities, theme }) {
      const utilities = Object.entries(theme('animationDelay')).map(([key, value]) => ({
        [`.animation-delay-${key}`]: {
          'animation-delay': value,
        },
      }));
      addUtilities(utilities);
    }
  ],
};
