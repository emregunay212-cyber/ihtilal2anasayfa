import type { Metadata, Viewport } from "next";
import { Cinzel, Inter } from "next/font/google";

import "../styles/reset.css";
import "../styles/globals.css";

import { AuthModalProvider } from "@/contexts/AuthModalContext";
import { CMSProvider } from "@/contexts/CMSContext";
import { UserAuthProvider } from "@/contexts/UserAuthContext";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { Vignette } from "@/components/ui/Vignette";

const cinzel = Cinzel({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-cinzel",
	display: "swap",
});

const inter = Inter({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-inter",
	display: "swap",
});

export const metadata: Metadata = {
	title: "İhtilal2 | 1-105 Orta Emek PvP Server",
	description:
		"İhtilal2 — 1-105 orta emek yapısıyla, modern PvP, sıfırdan dengeli ekonomi. 15 Haziran 2026 açılış.",
	category: "game",
	applicationName: "İhtilal2 PvP Server",
	authors: { name: "İhtilal2 Ekibi" },
	keywords:
		"metin2, private server, pvp, ihtilal2, 1-105, orta emek, metin2 türkiye",
	openGraph: {
		type: "website",
		title: "İhtilal2 | 1-105 Orta Emek PvP Server",
		description: "15 Haziran 2026 açılış. Pre-register şimdi açık.",
		siteName: "İhtilal2",
	},
	referrer: "origin-when-cross-origin",
};

export const viewport: Viewport = {
	themeColor: [{ color: "#0a0707" }],
	width: "device-width",
	initialScale: 1,
	maximumScale: 1,
	colorScheme: "dark",
};

interface RootProps {
	children: React.ReactNode;
}

export default function RootLayout({ children }: RootProps) {
	return (
		<html lang="tr" className={`${cinzel.variable} ${inter.variable}`}>
			<body className="font-body bg-darkBg text-bone antialiased">
				<UserAuthProvider>
					<CMSProvider>
						<AuthModalProvider>
							<Vignette />
							<NoiseOverlay />
							{children}
						</AuthModalProvider>
					</CMSProvider>
				</UserAuthProvider>
			</body>
		</html>
	);
}
