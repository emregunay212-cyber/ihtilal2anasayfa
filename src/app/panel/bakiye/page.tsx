"use client";

import React from "react";
import Link from "next/link";
import {
	FaCoins,
	FaPlus,
	FaArrowUp,
	FaArrowDown,
	FaShoppingCart,
} from "react-icons/fa";

import { UserPanelShell } from "@/components/UserPanelShell";
import { useUserAuth } from "@/contexts/UserAuthContext";

interface Transaction {
	id: string;
	type: "topup" | "purchase" | "bonus" | "refund";
	amount: number;
	description: string;
	date: string;
}

const sampleTransactions: Transaction[] = [];

const typeMeta: Record<
	Transaction["type"],
	{ label: string; color: string; icon: React.ReactNode; sign: "+" | "−" }
> = {
	topup: {
		label: "Yükleme",
		color: "text-green",
		icon: <FaArrowUp size={11} />,
		sign: "+",
	},
	purchase: {
		label: "Satın Alma",
		color: "text-blood",
		icon: <FaArrowDown size={11} />,
		sign: "−",
	},
	bonus: {
		label: "Bonus",
		color: "text-gold",
		icon: <FaPlus size={11} />,
		sign: "+",
	},
	refund: {
		label: "İade",
		color: "text-goldLight",
		icon: <FaArrowUp size={11} />,
		sign: "+",
	},
};

function formatDate(iso: string): string {
	return new Date(iso).toLocaleString("tr-TR", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
}

const topupPackages = [
	{ amount: 50, label: "₺50", coins: 5000, bonus: 0 },
	{ amount: 100, label: "₺100", coins: 10000, bonus: 1000, popular: true },
	{ amount: 250, label: "₺250", coins: 25000, bonus: 5000 },
	{ amount: 500, label: "₺500", coins: 50000, bonus: 15000 },
];

export default function BalancePage() {
	const { account } = useUserAuth();
	if (!account) return null;

	return (
		<UserPanelShell
			title="Bakiye & İşlemler"
			subtitle="Cash bakiyeni yönet, yeni yükleme yap, geçmiş işlemleri incele. Yatırılan tutara göre %10-50 bonus uygulanır."
		>
			{/* Balance card */}
			<div className="bg-cardBg border border-gold/30 p-6 md:p-8 mb-8 relative overflow-hidden">
				<div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
				<div className="flex items-center justify-between flex-wrap gap-4">
					<div>
						<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-2 flex items-center gap-2">
							<FaCoins size={11} />
							Mevcut Bakiye
						</div>
						<div className="font-display text-5xl md:text-6xl font-bold text-bone">
							{account.cash.toLocaleString("tr-TR")}{" "}
							<span className="text-gold text-3xl">₵</span>
						</div>
						<p className="text-disabledGray text-xs mt-3">
							İhtilal2 Cash — markette ürün almak için kullan.
						</p>
					</div>
					<Link
						href="/market"
						className="inline-flex items-center gap-2 px-6 py-3.5 bg-blood text-bone
						text-[11px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood
						hover:bg-gold hover:text-ink hover:border-gold transition-all"
					>
						<FaShoppingCart size={11} />
						Markete Git
					</Link>
				</div>
			</div>

			{/* Topup packages */}
			<section className="mb-10">
				<div className="flex items-center gap-3 mb-5">
					<FaPlus className="text-gold" size={14} />
					<h2 className="font-display text-bone text-lg font-bold uppercase tracking-[0.15em]">
						Bakiye Yükle
					</h2>
					<div className="flex-1 h-px bg-border" />
				</div>

				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					{topupPackages.map((p) => (
						<button
							key={p.amount}
							type="button"
							className={`relative bg-cardBg border p-5 flex flex-col items-center text-center gap-2
							hover:border-gold transition-all
							${p.popular ? "border-gold" : "border-border"}`}
						>
							{p.popular && (
								<span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.3em] bg-gold text-ink px-2 py-0.5 font-bold whitespace-nowrap">
									Popüler
								</span>
							)}
							<div className="font-display text-3xl font-bold text-bone mt-1">
								{p.label}
							</div>
							<div className="text-gold text-sm font-semibold">
								{p.coins.toLocaleString("tr-TR")} ₵
							</div>
							{p.bonus > 0 && (
								<div className="text-[10px] text-blood font-bold uppercase tracking-widest">
									+{p.bonus.toLocaleString("tr-TR")} bonus
								</div>
							)}
						</button>
					))}
				</div>
				<p className="text-[10px] text-disabledGray text-center mt-4 tracking-wide">
					Ödeme yöntemleri: Kredi Kartı · Havale/EFT · Papara · Kripto
				</p>
			</section>

			{/* Transaction history */}
			<section>
				<div className="flex items-center gap-3 mb-5">
					<FaCoins className="text-gold" size={14} />
					<h2 className="font-display text-bone text-lg font-bold uppercase tracking-[0.15em]">
						İşlem Geçmişi
					</h2>
					<div className="flex-1 h-px bg-border" />
					<span className="text-xs text-disabledGray">
						{sampleTransactions.length} işlem
					</span>
				</div>

				{sampleTransactions.length === 0 ? (
					<div className="bg-cardBg border border-border p-12 text-center">
						<FaCoins size={28} className="mx-auto mb-3 text-disabledGray/40" />
						<h3 className="text-bone text-sm font-semibold mb-1">
							Henüz İşlem Yok
						</h3>
						<p className="text-disabledGray text-xs leading-relaxed max-w-sm mx-auto">
							İlk yatırımına %50 bonus kazanırsın. Yukarıdaki paketlerden birini
							seçerek başla.
						</p>
					</div>
				) : (
					<div className="bg-cardBg border border-border">
						<div className="grid grid-cols-12 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
							<span className="col-span-2">Tip</span>
							<span className="col-span-5">Açıklama</span>
							<span className="col-span-2 hidden md:block">Tarih</span>
							<span className="col-span-3 md:col-span-3 text-right">Tutar</span>
						</div>
						{sampleTransactions.map((tx) => {
							const meta = typeMeta[tx.type];
							return (
								<div
									key={tx.id}
									className="grid grid-cols-12 px-5 py-4 items-center border-b border-border last:border-0
									hover:bg-darkBg/40 transition-colors"
								>
									<div
										className={`col-span-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] font-semibold ${meta.color}`}
									>
										{meta.icon}
										{meta.label}
									</div>
									<div className="col-span-5 text-bone text-sm">
										{tx.description}
									</div>
									<div className="hidden md:block col-span-2 text-disabledGray text-xs">
										{formatDate(tx.date)}
									</div>
									<div
										className={`col-span-5 md:col-span-3 text-right font-display font-bold ${meta.color}`}
									>
										{meta.sign}
										{tx.amount.toLocaleString("tr-TR")} ₵
									</div>
								</div>
							);
						})}
					</div>
				)}
			</section>
		</UserPanelShell>
	);
}
