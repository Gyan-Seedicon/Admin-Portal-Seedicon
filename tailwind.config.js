/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-plus-jakarta-sans)', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        // LIGHT MODE
        border: 'hsl(210, 40%, 91.4%)',
        input: 'hsl(210, 40%, 91.4%)',
        ring: 'hsl(210, 40%, 4.9%)',
        background: '#f0f0f0', // Main page background
        foreground: 'hsl(210, 40%, 4.9%)', // Main text
        primary: {
          DEFAULT: 'hsl(210, 40%, 11.2%)',
          foreground: 'hsl(210, 40%, 98%)',
        },
        secondary: {
          DEFAULT: 'hsl(210, 40%, 96.1%)',
          foreground: 'hsl(210, 40%, 11.2%)',
        },
        muted: {
          DEFAULT: 'hsl(210, 40%, 96.1%)',
          foreground: 'hsl(210, 40%, 46.9%)', // Secondary text
        },
        accent: {
          DEFAULT: 'hsl(210, 40%, 96.1%)',
          foreground: 'hsl(210, 40%, 11.2%)',
        },
        card: {
          DEFAULT: 'hsl(0, 0%, 100%)', // white for cards, sidebar, header
          foreground: 'hsl(210, 40%, 4.9%)',
        },
        
        // DARK MODE
        dark: {
          border: 'hsl(210, 40%, 17.5%)',
          input: 'hsl(210, 40%, 17.5%)',
          ring: 'hsl(210, 40%, 83.1%)',
          background: 'hsl(210, 40%, 4.9%)', // Main page background
          foreground: 'hsl(210, 40%, 98%)',
          primary: {
            DEFAULT: 'hsl(210, 40%, 98%)',
            foreground: 'hsl(210, 40%, 4.9%)',
          },
          secondary: {
            DEFAULT: 'hsl(210, 40%, 11.2%)',
            foreground: 'hsl(210, 40%, 98%)',
          },
          muted: {
            DEFAULT: 'hsl(210, 40%, 11.2%)',
            foreground: 'hsl(210, 40%, 65.1%)', // Secondary text
          },
          accent: {
            DEFAULT: 'hsl(210, 40%, 11.2%)',
            foreground: 'hsl(210, 40%, 98%)',
          },
          card: {
            DEFAULT: 'hsl(210, 40%, 11.2%)', // Slightly lighter for cards
            foreground: 'hsl(210, 40%, 98%)',
          },
        }
      }
    },
  },
  plugins: [],
}
