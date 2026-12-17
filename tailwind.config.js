/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Direction C — Modern Minimal design tokens
        primary: {
          DEFAULT: '#111827', // color-text-primary near-black
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#f3f4f6',
          foreground: '#111827',
        },
        accent: {
          DEFAULT: '#d97706', // color-accent amber/orange
          foreground: '#ffffff',
        },
        border: '#e5e7eb', // color-border light grey
        input: '#e5e7eb',
        ring: '#d97706', // color-border-focus amber
        background: '#ffffff', // color-bg-body white
        foreground: '#111827', // color-text-primary
        muted: {
          DEFAULT: '#f3f4f6',
          foreground: '#4b5563', // color-text-secondary grey
        },
        destructive: {
          DEFAULT: '#ef4444', // color-error red
          foreground: '#ffffff',
        },
        success: {
          DEFAULT: '#10b981', // color-success green
          foreground: '#ffffff',
        },
        warning: {
          DEFAULT: '#f59e0b', // color-warning amber
          foreground: '#ffffff',
        },
      },
      borderRadius: {
        none: '0',
        tight: '4px', // radius-tight
        DEFAULT: '4px',
      },
      spacing: {
        1: '4px',   // space-1
        2: '8px',   // space-2
        3: '12px',  // space-3
        4: '16px',  // space-4
        5: '24px',  // space-5
        6: '32px',  // space-6
        8: '48px',  // space-8
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],      // 12px
        sm: ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
        base: ['1rem', { lineHeight: '1.5rem' }],     // 16px
        lg: ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
        xl: ['1.5rem', { lineHeight: '2rem' }],       // 24px
      },
      fontWeight: {
        regular: '400',
        bold: '700',
      },
      lineHeight: {
        tight: '1.25',
        normal: '1.5',
      },
      boxShadow: {
        none: 'none',
      },
    },
  },
  plugins: [],
}
