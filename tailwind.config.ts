import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#22c55e',
          blue: '#38bdf8',
          dark: '#0f172a',
        },
      },
      boxShadow: {
        soft: '0 10px 40px rgba(2, 6, 23, 0.45)',
      },
    },
  },
  plugins: [],
} satisfies Config;
