import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/contexts/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		colors: {
			transparent: "transparent",
			current: "currentColor",
			green: "#4a6b3a",
			red: "#9a1a1a",
			white: "#f5efe4",
			black: "#0a0707",
			lightGray: "#d4cdbf",
			disabledGray: "#a89c88",
			darkGray: "#1a1410",
			gold: "#c9a961",
			goldLight: "#e6c878",
			darkBg: "#0a0707",
			cardBg: "#15100c",
			border: "#3a2a18",
			ink: "#0a0707",
			bone: "#f5efe4",
			blood: "#9a1a1a",
			bloodDark: "#5c1212",
		},
		extend: {
			backgroundImage: {
				"hero-throne": "url('/assets/hero-throne.jpg')",
				"dragon-warrior": "url('/assets/dragon-warrior.jpg')",
				"four-classes": "url('/assets/four-classes.jpg')",
				"antler-warrior": "url('/assets/antler-warrior.jpg')",
				"female-warrior": "url('/assets/female-warrior.jpg')",
			},
			fontFamily: {
				display: ["var(--font-cinzel)", "serif"],
				body: ["var(--font-inter)", "sans-serif"],
			},
			animation: {
				"fade-in": "fadeIn 0.6s ease-out",
				"scale-in": "scaleIn 0.2s ease-out",
				"pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
				"gold-glow": "goldGlow 2.5s ease-in-out infinite",
			},
			keyframes: {
				fadeIn: {
					"0%": { opacity: "0", transform: "translateY(10px)" },
					"100%": { opacity: "1", transform: "translateY(0)" },
				},
				scaleIn: {
					"0%": { opacity: "0", transform: "scale(0.96)" },
					"100%": { opacity: "1", transform: "scale(1)" },
				},
				goldGlow: {
					"0%, 100%": {
						boxShadow: "0 0 8px rgba(201, 169, 97, 0.4)",
					},
					"50%": {
						boxShadow: "0 0 16px rgba(230, 200, 120, 0.7)",
					},
				},
			},
		},
	},
	plugins: [],
};

export default config;
