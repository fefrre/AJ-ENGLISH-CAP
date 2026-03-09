import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        aj: {
          // --- VIP EXECUTIVE PALETTE (TRACK 2) ---
          vipBg: '#00172D',      // Executive Navy (Backgrounds) [cite: 544]
          vipSec: '#002147',     // Prestige Blue (Secondary) [cite: 552]
          vipBlack: '#0D0D0F',   // Luxury Black [cite: 587]
          gold: '#D4AF37',       // Rich Gold (Primary Accents) [cite: 562]
          goldLight: '#C9B37F',  // Champagne Gold (Gradients/Hover) [cite: 572]
          silver: '#C0C0C0',     // Metal Accents [cite: 579]
          porcelain: '#F5F6FA',  // Off-White (Text on dark) [cite: 596]
          
          // --- CAP STANDARD PALETTE (TRACK 1) ---
          blue: '#00247d',
          red: '#be133e',
        }
      },
      fontFamily: {
        heading: ['var(--font-manrope)', 'sans-serif'], // Manrope ExtraBold [cite: 605]
        sans: ['var(--font-inter)', 'sans-serif'],    // Inter Regular [cite: 628]
      },
      backgroundImage: {
        // Gradient VIP: Gold to Champagne (135 deg) [cite: 639]
        'vip-gradient': 'linear-gradient(135deg, #D4AF37 0%, #C9B37F 100%)',
        'vip-dark-gradient': 'radial-gradient(ellipse at top, #0f2e4d, #00172D, #000000)',
      },
      boxShadow: {
        // Sombra Dorada para botones VIP [cite: 645]
        'vip-glow': '0 10px 30px -10px rgba(212, 175, 55, 0.5)',
      }
    },
  },
  plugins: [],
};
export default config;