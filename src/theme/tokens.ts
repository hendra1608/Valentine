export const valentineTheme = {
  colors: {
    primary: 'hsla(350, 100%, 88%, 1)', // Soft Pink
    secondary: 'hsla(340, 80%, 60%, 1)', // Vibrant Rose
    accent: 'hsla(355, 100%, 94%, 1)', // Deep Blush
    glass: {
      background: 'rgba(255, 255, 255, 0.4)',
      border: 'rgba(255, 255, 255, 0.2)',
      shadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
    },
    text: {
      main: '#4A154B',
      sub: '#8E24AA',
    }
  },
  animations: {
    bounce: {
      y: [0, -10, 0],
      transition: { duration: 2, repeat: Infinity }
    },
    float: {
      y: [0, -20, 0],
      x: [0, 10, -10, 0],
      transition: { duration: 5, repeat: Infinity }
    }
  }
};
