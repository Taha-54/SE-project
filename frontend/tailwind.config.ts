import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
        100: '#fef3e2',
        400: '#FBA442',
        500: '#FBA442',
        600: '#e5932f',
        700: '#d1821e',
      },
        safe: '#22c55e',
        moderate: '#eab308',
        risky: '#ef4444',
      },
      fontFamily: {
        sans: ['Mukta', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
