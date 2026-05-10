"use client";

import React, { useMemo, useState } from "react";
import { FaSearch, FaBan } from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";

interface BanEntry {
	id: number;
	character: string;
	reason:
		| "Bot Kullanımı"
		| "Hile"
		| "Hakaret"
		| "Dupe"
		| "Spam"
		| "Sahtekarlık";
	duration: string;
	date: string;
}

const bans: BanEntry[] = [
	{
		id: 1,
		character: "ToxicGamer123",
		reason: "Bot Kullanımı",
		duration: "Kalıcı",
		date: "2026-05-08",
	},
	{
		id: 2,
		character: "DupeKing",
		reason: "Dupe",
		duration: "Kalıcı",
		date: "2026-05-07",
	},
	{
		id: 3,
		character: "AngryWarrior",
		reason: "Hakaret",
		duration: "30 gün",
		date: "2026-05-06",
	},
	{
		id: 4,
		character: "HackerBoy99",
		reason: "Hile",
		duration: "Kalıcı",
		date: "2026-05-05",
	},
	{
		id: 5,
		character: "SpamLord",
		reason: "Spam",
		duration: "7 gün",
		date: "2026-05-04",
	},
	{
		id: 6,
		character: "ScamMaster",
		reason: "Sahtekarlık",
		duration: "Kalıcı",
		date: "2026-05-03",
	},
	{
		id: 7,
		character: "FakeTrader",
		reason: "Sahtekarlık",
		duration: "60 gün",
		date: "2026-05-02",
	},
	{
		id: 8,
		character: "SilentBot",
		reason: "Bot Kullanımı",
		duration: "Kalıcı",
		date: "2026-05-01",
	},
	{
		id: 9,
		character: "RudeKnight",
		reason: "Hakaret",
		duration: "14 gün",
		date: "2026-04-30",
	},
	{
		id: 10,
		character: "ChaosMaker",
		reason: "Hile",
		duration: "Kalıcı",
		date: "2026-04-29",
	},
	{
		id: 11,
		character: "FloodSpammer",
		reason: "Spam",
		duration: "3 gün",
		date: "2026-04-28",
	},
	{
		id: 12,
		character: "DarkScammer",
		reason: "Sahtekarlık",
		duration: "Kalıcı",
		date: "2026-04-27",
	},
];

const reasonColors: Record<BanEntry["reason"], string> = {
	"Bot Kullanımı": "text-blood border-blood/40 bg-blood/5",
	Hile: "text-blood border-blood/40 bg-blood/5",
	Hakaret: "text-gold border-gold/40 bg-gold/5",
	Dupe: "text-blood border-blood/40 bg-blood/5",
	Spam: "text-disabledGray border-disabledGray/40 bg-disabledGray/5",
	Sahtekarlık: "text-blood border-blood/40 bg-blood/5",
};

function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString("tr-TR", {
		day: "2-digit",
		month: "long",
		year: "numeric",
	});
}

export default function BanListPage() {
	const [search, setSearch] = useState("");

	const filtered = useMemo(() => {
		if (!search.trim()) return bans;
		const q = search.toLowerCase();
		return bans.filter(
			(b) =>
				b.character.toLowerCase().includes(q) ||
				b.reason.toLowerCase().includes(q),
		);
	}, [search]);

	const permanent = bans.filter((b) => b.duration === "Kalıcı").length;

	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Şeffaflık"
				title="Ban Listesi"
				subtitle="Kurallara uymayan oyuncuların liste halinde paylaşımı. Adil oyun anlayışımızın bir parçası olarak tüm yasaklamalar şeffaf şekilde duyurulur."
				breadcrumb={[{ label: "Ban Listesi" }]}
			/>

			<main className="container mx-auto px-4 py-16">
				{/* Stats strip */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mb-10 max-w-3xl mx-auto">
					{[
						["Toplam Ban", bans.length.toString()],
						["Kalıcı", permanent.toString()],
						["Bu Ay", "12"],
						["Bu Hafta", "5"],
					].map(([label, value]) => (
						<div key={label} className="bg-cardBg py-5 text-center">
							<div className="font-display text-2xl text-blood font-bold">
								{value}
							</div>
							<div className="text-[10px] text-disabledGray uppercase tracking-[0.25em] mt-1">
								{label}
							</div>
						</div>
					))}
				</div>

				{/* Search */}
				<div className="max-w-3xl mx-auto mb-6">
					<div className="relative">
						<FaSearch
							size={12}
							className="absolute left-4 top-1/2 -translate-y-1/2 text-disabledGray"
						/>
						<input
							type="text"
							placeholder="Karakter adı veya sebep ara..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="w-full bg-cardBg border border-border pl-11 pr-4 py-3 text-sm
							text-bone placeholder:text-disabledGray/60
							focus:outline-none focus:border-gold transition-colors"
						/>
					</div>
				</div>

				{/* Ban table */}
				<div className="max-w-3xl mx-auto bg-cardBg border border-border">
					<div className="grid grid-cols-12 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
						<span className="col-span-1">#</span>
						<span className="col-span-4">Karakter</span>
						<span className="col-span-3 hidden md:block">Sebep</span>
						<span className="col-span-4 md:col-span-2 text-center">Süre</span>
						<span className="col-span-3 md:col-span-2 text-right">Tarih</span>
					</div>
					{filtered.length === 0 ? (
						<div className="p-10 text-center text-disabledGray text-sm">
							<FaBan className="mx-auto mb-3 text-disabledGray/50" size={24} />
							Aradığın kriterlere uyan ban kaydı yok.
						</div>
					) : (
						filtered.map((ban, idx) => (
							<div
								key={ban.id}
								className="grid grid-cols-12 px-5 py-4 items-center border-b border-border last:border-0
								hover:bg-darkBg/50 transition-colors group"
							>
								<div className="col-span-1 text-disabledGray font-display text-sm">
									{idx + 1}
								</div>
								<div className="col-span-4">
									<div className="text-bone font-semibold">{ban.character}</div>
									<div className="md:hidden text-[10px] text-disabledGray mt-0.5">
										{ban.reason}
									</div>
								</div>
								<div className="hidden md:block col-span-3">
									<span
										className={`inline-flex text-[10px] uppercase tracking-[0.2em] px-2 py-1 border ${
											reasonColors[ban.reason]
										}`}
									>
										{ban.reason}
									</span>
								</div>
								<div
									className={`col-span-4 md:col-span-2 text-center text-xs uppercase tracking-widest font-semibold
									${ban.duration === "Kalıcı" ? "text-blood" : "text-gold"}`}
								>
									{ban.duration}
								</div>
								<div className="col-span-3 md:col-span-2 text-right text-disabledGray text-xs">
									{formatDate(ban.date)}
								</div>
							</div>
						))
					)}
				</div>

				<p className="text-center text-xs text-disabledGray mt-10 max-w-2xl mx-auto leading-relaxed">
					Yanlış olduğunu düşündüğün bir ban için{" "}
					<a href="/iletisim" className="text-gold hover:underline">
						itiraz formunu
					</a>{" "}
					kullanabilirsin.
				</p>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
