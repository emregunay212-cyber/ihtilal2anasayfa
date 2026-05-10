"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaTrophy, FaCrown, FaFire, FaClock } from "react-icons/fa";

import { useCMS } from "@/contexts/CMSContext";
import antlerWarrior from "../../../public/assets/antler-warrior.jpg";

type SortMode = "pvp" | "playtime";

const rankColors: Record<number, string> = {
	1: "text-gold",
	2: "text-lightGray",
	3: "text-[#cd7f32]",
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

export function Ranking() {
	const { players } = useCMS();
	const [mode, setMode] = useState<SortMode>("pvp");

	const sortedPlayers = [...players].sort((a, b) =>
		mode === "pvp"
			? b.pvpKills - a.pvpKills
			: b.playtimeHours - a.playtimeHours,
	);

	const ranked = sortedPlayers
		.slice(0, 5)
		.map((p, idx) => ({ ...p, rank: idx + 1 }));

	const valueLabel = mode === "pvp" ? "Kıyım" : "Saat";
	const valueGetter = (p: (typeof ranked)[number]): string =>
		mode === "pvp"
			? p.pvpKills.toLocaleString("tr-TR")
			: `${p.playtimeHours.toLocaleString("tr-TR")}s`;

	return (
		<section id="ranking" className="w-full bg-darkBg py-20 px-4">
			<div className="container mx-auto">
				<div className="text-center mb-10">
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3">
						Sıralama
					</div>
					<h2 className="font-display text-3xl md:text-4xl font-bold text-bone">
						En Güçlü <span className="text-gold">Savaşçılar</span>
					</h2>
					<div className="w-12 h-px bg-gold mx-auto mt-4" />
					<p className="text-disabledGray max-w-xl mx-auto text-sm leading-7 mt-5">
						En çok kıyım yapan ve en çok zaman harcayan savaşçılar. Sen de
						yerini al.
					</p>
				</div>

				<div className="flex justify-center gap-2 mb-8">
					<button
						type="button"
						onClick={() => setMode("pvp")}
						className={`inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] px-5 py-2.5 border
						transition-all duration-200
						${
							mode === "pvp"
								? "border-gold bg-gold/10 text-gold"
								: "border-border text-disabledGray hover:border-gold/40 hover:text-bone"
						}`}
					>
						<FaFire size={11} />
						Savaş Puanı
					</button>
					<button
						type="button"
						onClick={() => setMode("playtime")}
						className={`inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] px-5 py-2.5 border
						transition-all duration-200
						${
							mode === "playtime"
								? "border-gold bg-gold/10 text-gold"
								: "border-border text-disabledGray hover:border-gold/40 hover:text-bone"
						}`}
					>
						<FaClock size={11} />
						Oyun Süresi
					</button>
				</div>

				<div className="max-w-5xl mx-auto grid md:grid-cols-[280px_1fr] gap-8">
					<div className="hidden md:block relative h-full min-h-[420px] overflow-hidden border border-border">
						<Image
							src={antlerWarrior}
							alt=""
							aria-hidden="true"
							placeholder="blur"
							className="absolute inset-0 w-full h-full object-cover"
						/>
						<div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/30 to-transparent" />
						{ranked[0] && (
							<div className="absolute bottom-0 left-0 right-0 p-5">
								<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-1">
									Mevcut Lider
								</div>
								<div className="font-display text-bone text-xl font-bold">
									{ranked[0].name}
								</div>
								<div className="text-disabledGray text-xs">
									{ranked[0].guild} Loncası
								</div>
							</div>
						)}
					</div>

					<div className="bg-cardBg border border-border">
						<div className="grid grid-cols-12 px-6 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
							<span className="col-span-2">Sıra</span>
							<span className="col-span-5">Savaşçı</span>
							<span className="col-span-2 text-center">Lvl</span>
							<span className="col-span-3 text-right">{valueLabel}</span>
						</div>

						{ranked.length === 0 ? (
							<div className="p-10 text-center text-disabledGray text-sm">
								Henüz oyuncu kaydı yok.
							</div>
						) : (
							ranked.map((player) => (
								<div
									key={player.name}
									className="grid grid-cols-12 px-6 py-5 border-b border-border last:border-0
									hover:bg-darkBg transition-colors duration-200 items-center group"
								>
									<div
										className={`col-span-2 font-display font-bold text-2xl flex items-center gap-2 ${
											rankColors[player.rank] ?? "text-disabledGray"
										}`}
									>
										{player.rank <= 3 ? (
											player.rank === 1 ? (
												<FaCrown size={14} />
											) : (
												<FaTrophy size={12} />
											)
										) : null}
										<span>{romanNumerals[player.rank] ?? player.rank}</span>
									</div>
									<div className="col-span-5">
										<div className="font-semibold text-bone group-hover:text-goldLight transition-colors">
											{player.name}
										</div>
										<div className="text-disabledGray text-xs mt-0.5">
											{player.guild}
										</div>
									</div>
									<div className="col-span-2 text-center text-bone font-display text-lg">
										{player.level}
									</div>
									<div
										className={`col-span-3 text-right font-display font-bold text-lg
										${mode === "pvp" ? "text-blood" : "text-gold"}`}
									>
										{valueGetter(player)}
									</div>
								</div>
							))
						)}

						<div className="px-6 py-4 text-center border-t border-border">
							<button className="text-xs uppercase tracking-[0.25em] text-disabledGray hover:text-gold transition-colors">
								Tüm Sıralamayı Gör →
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
