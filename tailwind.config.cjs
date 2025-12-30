// FILE: tailwind.config.cjs
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Base canvas colors
        paper: "#FDF8F5",
        cream: "#FDF6F0",
        blush: "#F8E8E0",
        lavender: "#EDE4F0",
        
        // Text colors
        ink: "#3D3D3D",
        muted: "#9A9A9A",
        
        // Glass styling
        glass: {
          white: "rgba(255, 255, 255, 0.6)",
          border: "rgba(255, 255, 255, 0.8)",
        },
        
        // Mood colors (soft pastels)
        mood: {
          heavy: "#D4C5D9",    // Muted lavender
          low: "#B8C9D9",      // Soft blue-gray
          neutral: "#E5D5C5",  // Warm sand
          warm: "#C5DBC5",     // Soft sage
          good: "#F5E5B5",     // Warm honey
        },
        
        // Accent for glows
        glow: {
          heavy: "rgba(212, 197, 217, 0.5)",
          low: "rgba(184, 201, 217, 0.5)",
          neutral: "rgba(229, 213, 197, 0.5)",
          warm: "rgba(197, 219, 197, 0.5)",
          good: "rgba(245, 229, 181, 0.5)",
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'ui-serif', 'Georgia', 'serif'],
      },
      borderRadius: {
        'glass': '1.5rem',
        'glass-lg': '2rem',
        'glass-xl': '2.5rem',
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.03)',
        'glass-lg': '0 8px 40px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 20px currentColor',
      },
      backdropBlur: {
        'glass': '16px',
      }
    }
  },
  plugins: []
};