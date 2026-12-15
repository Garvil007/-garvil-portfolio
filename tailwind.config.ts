import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F5F9",
        ink: "#101014",
        inkSoft: "#45454F",
        accent: "#3552F2",
        linkBlue: "#1F3BD6",
        lime: "#C8F560",
        lavender: "#BFC8FF",
        lavenderSoft: "#DDE1F5",
        peach: "#FFC9A8",
        yellow: "#FFC53D",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        hard: "8px 8px 0 #101014",
        hardSm: "5px 5px 0 #101014",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(40px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        pop: { from: { opacity: "0", transform: "scale(.8)" }, to: { opacity: "1", transform: "scale(1)" } },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(3deg)" },
        },
        spin: { to: { transform: "rotate(360deg)" } },
        flow: { to: { strokeDashoffset: "-120" } },
        travel: { to: { transform: "translateX(30px)" } },
        slide: { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        rise: "rise .8s ease-out both",
        pop: "pop .9s ease-out both",
        float: "float 5s ease-in-out infinite",
        spin30: "spin 30s linear infinite",
        flow: "flow 3s linear infinite",
        travel: "travel 1.4s linear infinite",
        slide: "slide 40s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
