module.exports = {
  theme: {
    extend: {
      colors: {
        // Brand - Purple
        brand: {
          DEFAULT: '#844DFF',
          hover: '#7040e0',
          light: '#A080FF',
          dark: '#2D0A6E',
          darker: '#1a0a3e',
          deepest: '#2b076e',
          bg: '#140536',
        },
        // Brand - Green Accent
        accent: {
          DEFAULT: '#00E68A',
        },
        // Status Colors
        danger: {
          DEFAULT: '#FB3748',
          bg: '#FFEBEC',
        },
        info: {
          DEFAULT: '#335CFF',
          bg: '#EBF1FF',
        },
        success: {
          DEFAULT: '#019455',
          hover: '#017A46',
          bg: '#EEFFF6',
          dark: '#00361F',
        },
        warning: {
          DEFAULT: '#FA7319',
          bg: '#FFF3EB',
        },
        timer: {
          DEFAULT: '#FF3B30',
        },
        // Neutrals
        muted: {
          DEFAULT: '#5C5C5C',
          light: '#A3A3A3',
          lighter: '#D1D1D1',
          bg: '#F7F7F7',
          faint: '#FAFAFA',
        },
        // Note/Alert
        note: {
          bg: '#FFF9EB',
          border: '#FFE082',
        },
      },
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
