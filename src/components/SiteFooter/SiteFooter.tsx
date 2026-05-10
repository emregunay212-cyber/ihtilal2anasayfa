import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
	FaDiscord,
	FaYoutube,
	FaInstagram,
	FaFacebookF,
	FaWhatsapp,
} from "react-icons/fa";

import logoImg from "../../../public/assets/logo.png";

const footerSections: ReadonlyArray<{
	title: string;
	links: ReadonlyArray<{ label: string; url: string }>;
}> = [
	{
		title: "Bilgi",
		links: [
			{ label: "İletişim", url: "/iletisim" },
			{ label: "Oyun Kuralları", url: "/kurallar" },
			{ label: "Ban Listesi", url: "/ban-listesi" },
			{ label: "Değişim Günlüğü", url: "/degisim-gunlugu" },
			{ label: "SSS", url: "/sss" },
		],
	},
	{
		title: "Market",
		links: [
			{ label: "Ürünler", url: "/market" },
			{ label: "Avantajlı Paketler", url: "/market/paketler" },
			{ label: "Hesap Satışları", url: "/market/hesap-satisi" },
			{ label: "Bonus Sistem", url: "/market/bonus" },
		],
	},
	{
		title: "Topluluk",
		links: [
			{ label: "Oyuncu Sıralaması", url: "/#ranking" },
			{ label: "Lonca Sıralaması", url: "/#guild-ranking" },
			{ label: "Turnuvalar", url: "/turnuvalar" },
			{ label: "Etkinlikler", url: "/#events" },
			{ label: "Videolar", url: "/#videos" },
		],
	},
];

const socialLinks = [
	{ icon: <FaDiscord size={14} />, url: "#", label: "Discord" },
	{ icon: <FaYoutube size={14} />, url: "#", label: "YouTube" },
	{ icon: <FaInstagram size={14} />, url: "#", label: "Instagram" },
	{ icon: <FaFacebookF size={14} />, url: "#", label: "Facebook" },
	{ icon: <FaWhatsapp size={14} />, url: "#", label: "WhatsApp" },
];

export function SiteFooter() {
	return (
		<footer className="w-full bg-cardBg border-t border-border">
			<div className="container mx-auto px-4 py-14">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
					{/* Brand column */}
					<div className="col-span-2 md:col-span-1">
						<Link
							href="/"
							aria-label="İhtilal2 Ana Sayfa"
							className="inline-flex items-center gap-3 mb-4 group"
						>
							<Image
								src={logoImg}
								alt="İhtilal2"
								width={56}
								height={56}
								className="h-14 w-auto group-hover:brightness-110 transition-all duration-200"
							/>
							<div className="flex flex-col leading-none">
								<span className="font-display text-xl font-bold text-bone tracking-wider">
									İHTİLAL<span className="text-blood ml-0.5">II</span>
								</span>
								<span className="text-[9px] uppercase tracking-[0.3em] text-gold/80 mt-1">
									PvP Server
								</span>
							</div>
						</Link>
						<p className="text-disabledGray text-xs leading-relaxed mb-5 max-w-xs">
							Türkiye&apos;nin en güçlü PvP Metin2 Private Server&apos;ı. Tahta
							otur, ordularını topla, savaşa git.
						</p>
						<div className="flex items-center gap-2">
							<span className="w-1.5 h-1.5 rounded-full bg-goldLight animate-pulse-slow" />
							<span className="text-[10px] text-gold uppercase tracking-[0.2em]">
								Server Açık
							</span>
						</div>
					</div>

					{/* Section columns */}
					{footerSections.map((section) => (
						<div key={section.title}>
							<h4 className="font-display text-bone text-sm font-semibold uppercase tracking-[0.25em] mb-5">
								{section.title}
							</h4>
							<ul className="flex flex-col gap-2.5">
								{section.links.map((link) => (
									<li key={link.label}>
										<Link
											href={link.url}
											className="text-disabledGray text-xs hover:text-gold transition-colors"
										>
											{link.label}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				{/* Social row */}
				<div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-5">
					<nav className="flex gap-2.5">
						{socialLinks.map(({ icon, url, label }) => (
							<Link
								key={label}
								href={url}
								aria-label={label}
								className="w-9 h-9 flex items-center justify-center
								border border-border text-disabledGray hover:text-gold hover:border-gold
								transition-all duration-200"
							>
								{icon}
							</Link>
						))}
					</nav>
					<p className="text-disabledGray text-xs text-center md:text-right tracking-wide">
						© MMXXVI İhtilal2 · Tüm hakları saklıdır.
						<br />
						Bu site resmi Metin2 ile bağlantılı değildir.
					</p>
				</div>
			</div>
		</footer>
	);
}
