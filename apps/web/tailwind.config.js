const color = (name) => `hsl(var(--${name}))`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        border: color('border'),
        background: color('background'),
        foreground: color('foreground'),
        muted: { DEFAULT: color('muted'), foreground: color('muted-foreground') },
        primary: { DEFAULT: color('primary'), foreground: color('primary-foreground') },
        destructive: color('destructive'),
      },
    },
  },
  plugins: [],
};
