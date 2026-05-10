"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaDownload } from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServerStats } from "@/components/ServerStats";
import { QuickLinks } from "@/components/QuickLinks";
import { CountdownBanner } from "@/components/CountdownBanner";
import { IntroVideo } from "@/components/IntroVideo";
import { News } from "@/components/News";
import { Events } from "@/components/Events";
import { Features } from "@/components/Features";
import { Rates } from "@/components/Rates";
import { Ranking } from "@/components/Ranking";
import { GuildRanking } from "@/components/GuildRanking";
import { Videos } from "@/components/Videos";
import { Download } from "@/components/Download";
import { AuthModals } from "@/components/AuthModal";
import { useAuthModal } from "@/contexts/AuthModalContext";
import { contents } from "@/mock/contents";

export default function Home() {
	const [currentIndex, setCurrentIndex] = useState(0);
	const { open } = useAuthModal();

	const handleSlide = (newIndex: number) => setCurrentIndex(newIndex);

	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />

			{/* ─── HERO ─── */}
			<main className="relative flex flex-col justify-center min-h-[92vh] bg-hero-throne bg-cover bg-center bg-no-repeat">
				<div className="absolute inset-0 bg-gradient-to-r from-darkBg via-darkBg/85 to-darkBg/30" />
				<div className="absolute inset-0 bg-gradient-to-t from-darkBg via-transparent to-transparent" />
				<div className="absolute inset-0 bg-gradient-to-b from-darkBg/40 via-transparent to-darkBg/40" />

				<div className="relative container mx-auto px-4 py-20">
					<div className="max-w-xl flex flex-col gap-6">
						<div
							className="inline-flex items-center gap-2 w-fit px-3 py-1.5
							border border-blood/40 bg-blood/5 text-blood
							text-[10px] uppercase tracking-[0.3em] font-semibold"
						>
							<span className="w-1.5 h-1.5 rounded-full bg-blood animate-pulse-slow" />
							15 Haziran 2026 · 0 Açılış
						</div>

						<div>
							<div className="text-[10px] uppercase tracking-[0.5em] text-gold/80 mb-3">
								1-105 ORTA EMEK · MMXXVI
							</div>
							<h1 className="font-display text-6xl md:text-8xl font-bold leading-[0.95] tracking-tight">
								<span className="text-blood text-shadow-blood">İHTİLAL</span>
								<br />
								<span className="text-bone">II</span>
							</h1>
							<div className="flex items-center gap-3 mt-4">
								<div className="w-12 h-px bg-gold" />
								<p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase">
									Cepheye Hazırlan
								</p>
							</div>
						</div>

						<div className="relative h-24 mt-2">
							{contents.map((element, index) => (
								<p
									key={index}
									className={`text-sm leading-8 text-disabledGray absolute top-0 left-0 max-w-md
									transition-all duration-700 ${
										currentIndex === index
											? "opacity-100 translate-y-0"
											: "opacity-0 translate-y-2 pointer-events-none"
									}`}
								>
									{element.text.join("")}
								</p>
							))}
						</div>

						<div className="flex gap-2">
							{contents.map((_, index) => (
								<button
									key={index}
									aria-label={`Slayt ${index + 1}`}
									onClick={() => handleSlide(index)}
									className={`h-px transition-all duration-300 ${
										currentIndex === index
											? "w-12 bg-gold"
											: "w-6 bg-disabledGray/40 hover:bg-disabledGray"
									}`}
								/>
							))}
						</div>

						<div className="flex flex-wrap gap-3 mt-3">
							<button
								type="button"
								onClick={() => open("register")}
								className="inline-flex items-center justify-center gap-2 px-7 py-3.5
								bg-blood text-bone text-xs uppercase tracking-[0.25em] font-bold
								rounded-sm border border-blood
								hover:bg-gold hover:text-ink hover:border-gold
								active:scale-[0.98] transition-all duration-200
								shadow-[0_0_30px_rgba(154,26,26,0.3)]"
							>
								Pre-Register Ol
							</button>
							<Link
								href="#download"
								className="inline-flex items-center justify-center gap-2 px-7 py-3.5
								border border-bone/40 text-bone text-xs uppercase tracking-[0.25em] font-bold
								rounded-sm
								hover:border-gold hover:text-gold hover:bg-gold/5
								active:scale-[0.98] transition-all duration-200"
							>
								<FaDownload size={14} />
								İstemciyi İndir
							</Link>
						</div>
					</div>
				</div>

				<div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
			</main>

			<CountdownBanner />
			<IntroVideo />
			<QuickLinks />
			<ServerStats />
			<Features />
			<Rates />
			<News />
			<Events />
			<Ranking />
			<GuildRanking />
			<Videos />
			<Download />

			<SiteFooter />

			<AuthModals />
		</div>
	);
}
