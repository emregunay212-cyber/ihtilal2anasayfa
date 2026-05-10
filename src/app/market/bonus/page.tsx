"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaGift, FaCheck, FaCalendarAlt, FaPaperPlane } from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";

interface DailyReward {
	day: number;
	reward: string;
	value: string;
	claimed: boolean;
}

const dailyRewards: DailyReward[] = [
	{ day: 1, reward: "Yang Paketi", value: "5M", claimed: true },
	{ day: 2, reward: "EXP Boost", value: "30 dk", claimed: true },
	{ day: 3, reward: "Yang Paketi", value: "10M", claimed: true },
	{ day: 4, reward: "Geri Dönüş Pergameni", value: "5x", claimed: false },
	{ day: 5, reward: "EXP Boost", value: "1 saat", claimed: false },
	{ day: 6, reward: "Premium", value: "1 gün", claimed: false },
	{ day: 7, reward: "Sınırlı Kostüm", value: "Özel", claimed: false },
];

const tabs = [
	{ label: "Ürünler", url: "/market", active: false },
	{ label: "Avantajlı Paketler", url: "/market/paketler", active: false },
	{ label: "Hesap Satışları", url: "/market/hesap-satisi", active: false },
	{ label: "Bonus Sistem", url: "/market/bonus", active: true },
];

const bonusTiers = [
	{ amount: "₺50 - ₺99", bonus: "+%10", note: "Başlangıç bonusu" },
	{ amount: "₺100 - ₺249", bonus: "+%20", note: "Standart bonus" },
	{ amount: "₺250 - ₺499", bonus: "+%30", note: "Avantajlı bonus" },
	{ amount: "₺500 - ₺999", bonus: "+%40", note: "Premium bonus" },
	{ amount: "₺1000+", bonus: "+%50", note: "VIP bonus", highlight: true },
];

export default function BonusPage() {
	const [code, setCode] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [feedback, setFeedback] = useState<string | null>(null);

	const handleCodeSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!code.trim()) return;
		setSubmitting(true);
		setFeedback(null);
		await new Promise((r) => setTimeout(r, 1000));
		setSubmitting(false);
		setFeedback("Kod kontrol ediliyor — eşleşme bulunamadı. (mock)");
		setCode("");
	};

	const currentDay = dailyRewards.findIndex((d) => !d.claimed) + 1 || 7;

	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Sadakat Programı"
				title="Bonus Sistem"
				subtitle="Günlük giriş ödülleri, ödeme bonusları ve özel kodlar. İhtilal2'de zaman geçirmek karşılığını verir."
				breadcrumb={[
					{ label: "Market", url: "/market" },
					{ label: "Bonus Sistem" },
				]}
			/>

			<main className="container mx-auto px-4 py-16">
				{/* Tabs */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mb-12 max-w-4xl mx-auto">
					{tabs.map((tab) => (
						<Link
							key={tab.label}
							href={tab.url}
							className={`text-center py-4 text-[11px] uppercase tracking-[0.25em] font-semibold transition-colors
							${
								tab.active
									? "bg-gold/10 text-gold"
									: "bg-cardBg text-disabledGray hover:bg-darkBg hover:text-bone"
							}`}
						>
							{tab.label}
						</Link>
					))}
				</div>

				<div className="max-w-5xl mx-auto flex flex-col gap-14">
					{/* Daily login rewards */}
					<section>
						<div className="flex items-center gap-3 mb-6">
							<FaCalendarAlt className="text-gold" size={14} />
							<h2 className="font-display text-2xl text-bone font-bold">
								Günlük Giriş Ödülleri
							</h2>
							<div className="flex-1 h-px bg-border" />
							<span className="text-xs text-disabledGray">
								Gün <span className="text-gold font-bold">{currentDay}</span> /
								7
							</span>
						</div>

						<div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
							{dailyRewards.map((d) => (
								<div
									key={d.day}
									className={`relative bg-cardBg border p-5 flex flex-col items-center text-center gap-2 transition-all
									${
										d.claimed
											? "border-border opacity-50"
											: d.day === currentDay
											  ? "border-gold animate-gold-glow"
											  : "border-border hover:border-gold/40"
									}`}
								>
									{d.claimed && (
										<div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center">
											<FaCheck size={9} className="text-gold" />
										</div>
									)}
									<div className="text-[10px] uppercase tracking-[0.25em] text-disabledGray">
										Gün {d.day}
									</div>
									<FaGift
										size={20}
										className={d.claimed ? "text-disabledGray" : "text-gold"}
									/>
									<div className="font-display text-bone text-sm font-semibold">
										{d.reward}
									</div>
									<div className="text-xs text-gold font-bold">{d.value}</div>
								</div>
							))}
						</div>
					</section>

					{/* Bonus tiers */}
					<section>
						<div className="flex items-center gap-3 mb-6">
							<FaGift className="text-gold" size={14} />
							<h2 className="font-display text-2xl text-bone font-bold">
								Ödeme Bonus Oranları
							</h2>
							<div className="flex-1 h-px bg-border" />
						</div>

						<div className="bg-cardBg border border-border">
							{bonusTiers.map((tier, idx) => (
								<div
									key={idx}
									className={`grid grid-cols-3 px-6 py-5 items-center border-b border-border last:border-0
									${tier.highlight ? "bg-gold/5" : ""} hover:bg-darkBg/40 transition-colors`}
								>
									<div className="text-bone font-display text-base font-semibold">
										{tier.amount}
									</div>
									<div className="text-disabledGray text-xs hidden md:block">
										{tier.note}
									</div>
									<div
										className={`text-right font-display text-2xl font-bold col-span-2 md:col-span-1
										${tier.highlight ? "text-gold" : "text-bone"}`}
									>
										{tier.bonus}
									</div>
								</div>
							))}
						</div>
					</section>

					{/* Bonus code */}
					<section className="max-w-xl mx-auto w-full">
						<div className="bg-cardBg border border-border p-8">
							<div className="text-center mb-6">
								<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-2">
									Promosyon
								</div>
								<h2 className="font-display text-2xl text-bone font-bold">
									Bonus Kodu Kullan
								</h2>
							</div>
							<form onSubmit={handleCodeSubmit} className="flex gap-2">
								<input
									type="text"
									placeholder="KODUNU YAZ"
									value={code}
									onChange={(e) => setCode(e.target.value.toUpperCase())}
									disabled={submitting}
									className="flex-1 bg-darkBg border border-border px-4 py-3 text-bone text-sm
									tracking-widest font-semibold focus:outline-none focus:border-gold
									transition-colors disabled:opacity-50"
								/>
								<button
									type="submit"
									disabled={submitting || !code.trim()}
									className="inline-flex items-center gap-2 px-5 py-3 bg-blood
									text-bone text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm
									border border-blood hover:bg-gold hover:text-ink hover:border-gold
									disabled:opacity-50 disabled:cursor-not-allowed
									active:scale-[0.97] transition-all duration-200"
								>
									<FaPaperPlane size={11} />
									{submitting ? "..." : "Uygula"}
								</button>
							</form>
							{feedback && (
								<p className="text-center text-xs text-disabledGray mt-4">
									{feedback}
								</p>
							)}
						</div>
					</section>
				</div>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
