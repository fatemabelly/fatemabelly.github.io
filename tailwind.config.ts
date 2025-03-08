// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        space: {
          // Deep space colors
          dark: '#0B0B1F',
          darker: '#050510',
          // Cosmic accent colors
          purple: '#6B46C1',
          indigo: '#4F46E5',
          nebula: '#8B5CF6',
          // Star colors
          starlight: '#F9FAFB',
          stardust: '#E5E7EB',
          // Accent colors for interactive elements
          cosmic: {
            blue: '#60A5FA',
            purple: '#A78BFA',
            pink: '#F472B6',
          }
        },
        teaching: {
          primary: '#2563EB',    // For teaching-related content
          secondary: '#7C3AED',  // For STEM content
          accent: '#EC4899',     // For space education highlights
        }
      },
      backgroundImage: {
        'gradient-cosmic': 'linear-gradient(to right, var(--tw-gradient-stops))',
        'star-field': 'radial-gradient(circle, transparent 20%, #0B0B1F 90%)',
      },
      animation: {
        'twinkle': 'twinkle 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shooting-star': 'shooting-star 2s ease-out infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'shooting-star': {
          '0%': { transform: 'translateX(0) translateY(0)', opacity: '1' },
          '100%': { transform: 'translateX(200px) translateY(200px)', opacity: '0' },
        }
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '65ch',
            color: 'inherit',
            a: {
              color: '#60A5FA',
              '&:hover': {
                color: '#93C5FD',
              },
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;