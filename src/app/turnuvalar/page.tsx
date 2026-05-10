"use client";

import React, { useState } from "react";
import {
	FaTrophy,
	FaCalendarAlt,
	FaUsers,
	FaCoins,
	FaCheck,
} from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";

interface Tournament {
	id: number;
	name: string;
	type: "1v1" | "3v3" | "Lonca";
	date: string;
	prizePool: string;
	participants: number;
	maxParticipants: number;
	status: "open" | "full" | "started";
}

const upcoming: Tournament[] = [
	{
		id: 1,
		name: "Kanlı Ay Şampiyonası",
		type: "1v1",
		date: "2026-05-15T20:00",
		prizePool: "5.000 ₺ + Sınırlı Kostüm",
		participants: 84,
		maxParticipants: 128,
		status: "open",
	},
	{
		id: 2,
		name: "Lonca Savaşı: Bayrak Akını",
		type: "Lonca",
		date: "2026-05-18T21:00",
		prizePool: "10.000 ₺ Yang Paketi",
		participants: 12,
		maxParticipants: 16,
		status: "open",
	},
	{
		id: 3,
		name: "Üçlü Arena Turnuvası",
		type: "3v3",
		date: "2026-05-22T20:30",
		prizePool: "3.000 ₺ + Ejder Pulu",
		participants: 32,
		maxParticipants: 32,
		status: "full",
	},
];

interface PastTournament {
	id: number;
	name: string;
	type: Tournament["type"];
	date: string;
	winner: string;
	winnerGuild: string;
}

const past: PastTournament[] = [
	{
		id: 101,
		name: "Mayıs Açılış Turnuvası",
		type: "1v1",
		date: "2026-05-01",
		winner: "DarkKnight",
		winnerGuild: "İhtilal",
	},
	{
		id: 102,
		name: "Lonca Egemenlik Mücadelesi",
		type: "Lonca",
		date: "2026-04-25",
		winner: "İhtilal Loncası",
		winnerGuild: "—",
	},
	{
		id: 103,
		name: "Üçlü Bahar Turnuvası",
		type: "3v3",
		date: "2026-04-18",
		winner: "Kıyamet Üçlüsü",
		winnerGuild: "Kıyamet",
	},
];

const typeColors: Record<Tournament["type"], string> = {
	"1v1": "text-blood border-blood/40 bg-blood/5",
	"3v3": "text-gold border-gold/40 bg-gold/5",
	Lonca: "text-bone border-bone/30 bg-bone/5",
};

function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString("tr-TR", {
		day: "2-digit",
		month: "long",
		year: "numeric",
	});
}

function formatDateTime(iso: string): string {
	return new Date(iso).toLocaleString("tr-TR", {
		day: "2-digit",
		month: "long",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export default function TournamentsPage() {
	const [registered, setRegistered] = useState<Set<number>>(new Set());

	const toggleRegister = (id: number, status: Tournament["status"]) => {
		if (status !== "open") return;
		setRegistered((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	};

	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Rekabet"
				title="Turnuvalar"
				subtitle="Düzenli olarak gerçekleşen 1v1, 3v3 ve lonca turnuvaları. Her turnuva için ödül havuzu ve kayıt formu burada."
				breadcrumb={[{ label: "Turnuvalar" }]}
			/>

			<main className="container mx-auto px-4 py-16">
				{/* Upcoming */}
				<section className="mb-16">
					<div className="flex items-center gap-3 mb-8">
						<FaCalendarAlt className="text-gold" size={14} />
						<h2 className="font-display text-2xl text-bone font-bold">
							Yaklaşan Turnuvalar
						</h2>
						<div className="flex-1 h-px bg-border" />
						<span className="text-xs text-disabledGray">
							{upcoming.length} aktif
						</span>
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
						{upcoming.map((t) => {
							const isRegistered = registered.has(t.id);
							const isOpen = t.status === "open";
							return (
								<article
									key={t.id}
									className={`relative bg-cardBg border p-6 flex flex-col gap-5
									${isRegistered ? "border-gold" : "border-border hover:border-gold/60"}
									transition-all duration-300`}
								>
									<div className="flex items-start justify-between gap-3">
										<span
											className={`inline-flex text-[10px] uppercase tracking-[0.25em] px-2 py-1 border ${
												typeColors[t.type]
											}`}
										>
											{t.type}
										</span>
										{t.status === "full" && (
											<span className="text-[10px] uppercase tracking-[0.25em] text-blood font-semibold">
												DOLU
											</span>
										)}
										{t.status === "started" && (
											<span className="text-[10px] uppercase tracking-[0.25em] text-disabledGray font-semibold">
												BAŞLADI
											</span>
										)}
									</div>

									<div>
										<h3 className="font-display text-xl text-bone font-bold leading-tight mb-2">
											{t.name}
										</h3>
										<div className="text-xs text-gold/80 font-semibold uppercase tracking-widest">
											{formatDateTime(t.date)}
										</div>
									</div>

									<div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
										<div>
											<div className="text-[10px] uppercase tracking-widest text-disabledGray mb-1 flex items-center gap-1.5">
												<FaCoins size={9} />
												Ödül
											</div>
											<div className="text-bone text-sm font-semibold leading-tight">
												{t.prizePool}
											</div>
										</div>
										<div>
											<div className="text-[10px] uppercase tracking-widest text-disabledGray mb-1 flex items-center gap-1.5">
												<FaUsers size={9} />
												Katılımcı
											</div>
											<div className="text-bone text-sm font-semibold">
												{t.participants}{" "}
												<span className="text-disabledGray">
													/ {t.maxParticipants}
												</span>
											</div>
										</div>
									</div>

									{/* Capacity bar */}
									<div className="space-y-2">
										<div className="h-1 bg-darkBg overflow-hidden">
											<div
												className={`h-full transition-all duration-500 ${
													t.status === "full" ? "bg-blood" : "bg-gold"
												}`}
												style={{
													width: `${
														(t.participants / t.maxParticipants) * 100
													}%`,
												}}
											/>
										</div>
									</div>

									<button
										type="button"
										onClick={() => toggleRegister(t.id, t.status)}
										disabled={!isOpen}
										className={`mt-2 inline-flex items-center justify-center gap-2 px-4 py-3
										text-[11px] uppercase tracking-[0.25em] font-semibold rounded-sm border
										transition-all duration-200 active:scale-[0.97]
										${
											!isOpen
												? "border-border text-disabledGray cursor-not-allowed opacity-60"
												: isRegistered
												  ? "border-gold bg-gold text-ink"
												  : "border-blood bg-blood text-bone hover:bg-gold hover:text-ink hover:border-gold"
										}`}
									>
										{isRegistered ? (
											<>
												<FaCheck size={11} />
												Kayıtlısın
											</>
										) : t.status === "full" ? (
											"Kontenjan Doldu"
										) : t.status === "started" ? (
											"Başladı"
										) : (
											"Kayıt Ol"
										)}
									</button>
								</article>
							);
						})}
					</div>
				</section>

				{/* Past */}
				<section className="max-w-4xl mx-auto">
					<div className="flex items-center gap-3 mb-6">
						<FaTrophy className="text-gold" size={14} />
						<h2 className="font-display text-2xl text-bone font-bold">
							Geçmiş Turnuvalar
						</h2>
						<div className="flex-1 h-px bg-border" />
					</div>

					<div className="bg-cardBg border border-border">
						<div className="grid grid-cols-12 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
							<span className="col-span-5 md:col-span-4">Turnuva</span>
							<span className="col-span-2 hidden md:block">Tip</span>
							<span className="col-span-3 md:col-span-3">Kazanan</span>
							<span className="col-span-4 md:col-span-3 text-right">Tarih</span>
						</div>
						{past.map((p) => (
							<div
								key={p.id}
								className="grid grid-cols-12 px-5 py-4 items-center border-b border-border last:border-0
								hover:bg-darkBg/40 transition-colors"
							>
								<div className="col-span-5 md:col-span-4 font-display text-bone font-semibold text-sm">
									{p.name}
								</div>
								<div className="hidden md:block col-span-2">
									<span
										className={`inline-flex text-[9px] uppercase tracking-[0.25em] px-2 py-1 border ${
											typeColors[p.type]
										}`}
									>
										{p.type}
									</span>
								</div>
								<div className="col-span-3 md:col-span-3">
									<div className="flex items-center gap-2 text-sm text-bone">
										<FaTrophy className="text-gold" size={11} />
										{p.winner}
									</div>
								</div>
								<div className="col-span-4 md:col-span-3 text-right text-disabledGray text-xs">
									{formatDate(p.date)}
								</div>
							</div>
						))}
					</div>
				</section>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
