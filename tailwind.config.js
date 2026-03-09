module.exports = {
  theme: {
    extend: {
      animation: {
        "fade-in": "fadeIn 0.2s ease-out",
        "zoom-in": "zoomIn 0.2s ease-out",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        zoomIn: {
          from: { transform: "scale(0.95)" },
          to: { transform: "scale(1)" },
        },
      },
    },
  },
};
