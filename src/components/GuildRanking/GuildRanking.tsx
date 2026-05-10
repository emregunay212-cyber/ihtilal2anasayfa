"use client";

import React from "react";
import { FaShieldAlt, FaCrown } from "react-icons/fa";

import { useCMS } from "@/contexts/CMSContext";
import type { GuildItem } from "@/mock/guilds";

const emperorColors: Record<GuildItem["emperor"], string> = {
	Şinsu: "text-[#5fa8e8]",
	Çunco: "text-[#e8a55f]",
	Çinno: "text-[#7ad17a]",
};

const romanNumerals: Record<number, string> = {
	1: "I",
	2: "II",
	3: "III",
	4: "IV",
	5: "V",
	6: "VI",
	7: "VII",
	8: "VIII",
	9: "IX",
	10: "X",
};

export function GuildRanking() {
	const { guilds } = useCMS();

	const sorted = [...guilds]
		.sort((a, b) => b.score - a.score)
		.slice(0, 5)
		.map((g, i) => ({ ...g, rank: i + 1 }));

	return (
		<section id="guild-ranking" className="w-full bg-darkBg py-20 px-4">
			<div className="container mx-auto">
				<div className="text-center mb-12">
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3 inline-flex items-center gap-2">
						<FaShieldAlt size={11} />
						Loncalar
					</div>
					<h2 className="font-display text-3xl md:text-4xl font-bold text-bone">
						En Güçlü <span className="text-blood">Loncalar</span>
					</h2>
					<div className="w-12 h-px bg-gold mx-auto mt-4" />
				</div>

				<div className="max-w-4xl mx-auto bg-cardBg border border-border">
					<div className="grid grid-cols-12 px-5 md:px-8 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
						<span className="col-span-1">#</span>
						<span className="col-span-4">Lonca</span>
						<span className="col-span-3 hidden md:block">Lider</span>
						<span className="col-span-2 hidden md:block">İmparator</span>
						<span className="col-span-2 md:col-span-1 text-center">Üye</span>
						<span className="col-span-3 md:col-span-1 text-right">Skor</span>
					</div>

					{sorted.length === 0 ? (
						<div className="p-10 text-center text-disabledGray text-sm">
							Henüz lonca yok.
						</div>
					) : (
						sorted.map((guild) => (
							<div
								key={guild.name}
								className="group grid grid-cols-12 px-5 md:px-8 py-5 items-center
								border-b border-border last:border-0 hover:bg-darkBg transition-colors duration-200"
							>
								<div
									className={`col-span-1 font-display font-bold text-2xl flex items-center gap-2
									${
										guild.rank === 1
											? "text-gold"
											: guild.rank === 2
											  ? "text-lightGray"
											  : guild.rank === 3
											    ? "text-[#cd7f32]"
											    : "text-disabledGray"
									}`}
								>
									{guild.rank === 1 && <FaCrown size={12} />}
									<span>{romanNumerals[guild.rank] ?? guild.rank}</span>
								</div>

								<div className="col-span-7 md:col-span-4">
									<div className="font-display font-semibold text-bone group-hover:text-goldLight transition-colors">
										{guild.name}
									</div>
									<div className="md:hidden text-disabledGray text-xs mt-0.5">
										{guild.leader} · {guild.members} üye
									</div>
								</div>

								<div className="hidden md:block col-span-3 text-sm text-bone">
									{guild.leader}
								</div>

								<div
									className={`hidden md:block col-span-2 text-xs uppercase tracking-widest font-semibold ${
										emperorColors[guild.emperor]
									}`}
								>
									{guild.emperor}
								</div>

								<div className="hidden md:block col-span-1 text-center text-bone font-display">
									{guild.members}
								</div>

								<div className="col-span-4 md:col-span-1 text-right font-display font-bold text-blood">
									{guild.score.toLocaleString("tr-TR")}
								</div>
							</div>
						))
					)}

					<div className="px-6 py-4 text-center border-t border-border">
						<button className="text-xs uppercase tracking-[0.25em] text-disabledGray hover:text-gold transition-colors">
							Tüm Loncaları Gör →
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
