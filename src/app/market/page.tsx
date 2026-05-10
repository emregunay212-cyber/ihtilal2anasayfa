"use client";

import React, { useMemo, useState } from "react";
import {
	FaShoppingCart,
	FaBolt,
	FaCoins,
	FaTshirt,
	FaCrown,
} from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";

type Category = "Tümü" | "Premium" | "EXP Boost" | "Yang Paketi" | "Kostüm";

interface Product {
	id: number;
	name: string;
	category: Exclude<Category, "Tümü">;
	price: number;
	priceLabel: string;
	description: string;
	icon: React.ReactNode;
	popular?: boolean;
}

const products: Product[] = [
	{
		id: 1,
		name: "Premium 7 Gün",
		category: "Premium",
		price: 25,
		priceLabel: "₺25",
		description: "EXP +50%, Drop +30%, Yang +25% — 7 gün boyunca aktif",
		icon: <FaCrown size={20} />,
	},
	{
		id: 2,
		name: "Premium 30 Gün",
		category: "Premium",
		price: 79,
		priceLabel: "₺79",
		description: "EXP +50%, Drop +30%, Yang +25% — 30 gün, en popüler seçim",
		icon: <FaCrown size={20} />,
		popular: true,
	},
	{
		id: 3,
		name: "EXP Boost x2 (24 saat)",
		category: "EXP Boost",
		price: 12,
		priceLabel: "₺12",
		description: "Tüm EXP kazanımı 24 saat boyunca ikiye katlanır",
		icon: <FaBolt size={20} />,
	},
	{
		id: 4,
		name: "EXP Boost x3 (12 saat)",
		category: "EXP Boost",
		price: 18,
		priceLabel: "₺18",
		description: "Yoğun seviye atlama için x3 boost — 12 saat",
		icon: <FaBolt size={20} />,
	},
	{
		id: 5,
		name: "100 Milyon Yang",
		category: "Yang Paketi",
		price: 30,
		priceLabel: "₺30",
		description: "Doğrudan oyun içi karakterine 100M yang yatırılır",
		icon: <FaCoins size={20} />,
	},
	{
		id: 6,
		name: "500 Milyon Yang",
		category: "Yang Paketi",
		price: 120,
		priceLabel: "₺120",
		description: "Büyük yatırım için, %20 indirimli paket",
		icon: <FaCoins size={20} />,
		popular: true,
	},
	{
		id: 7,
		name: "Ejder Pulu Kostümü",
		category: "Kostüm",
		price: 45,
		priceLabel: "₺45",
		description: "Sadece İhtilal2'ye özel, sınırlı sayıda kostüm",
		icon: <FaTshirt size={20} />,
	},
	{
		id: 8,
		name: "Karanlık Şövalye Seti",
		category: "Kostüm",
		price: 65,
		priceLabel: "₺65",
		description: "Tam set kostüm + zırh efekti + auralı silah görselli",
		icon: <FaTshirt size={20} />,
	},
];

const categories: Category[] = [
	"Tümü",
	"Premium",
	"EXP Boost",
	"Yang Paketi",
	"Kostüm",
];

export default function MarketPage() {
	const [active, setActive] = useState<Category>("Tümü");

	const filtered = useMemo(() => {
		if (active === "Tümü") return products;
		return products.filter((p) => p.category === active);
	}, [active]);

	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Mağaza"
				title="Market"
				subtitle="Premium üyelik, EXP boost, yang paketleri ve sınırlı kostümler. Tüm satın alımlar anlık olarak hesabına yansır."
				breadcrumb={[{ label: "Market" }]}
			/>

			<main className="container mx-auto px-4 py-16">
				{/* Quick links to sub pages */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mb-12 max-w-4xl mx-auto">
					{[
						{ label: "Ürünler", url: "/market", active: true },
						{ label: "Avantajlı Paketler", url: "/market/paketler" },
						{ label: "Hesap Satışları", url: "/market/hesap-satisi" },
						{ label: "Bonus Sistem", url: "/market/bonus" },
					].map((tab) => (
						<a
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
						</a>
					))}
				</div>

				{/* Filter */}
				<div className="flex justify-center flex-wrap gap-2 mb-10">
					{categories.map((c) => (
						<button
							key={c}
							type="button"
							onClick={() => setActive(c)}
							className={`text-[10px] uppercase tracking-[0.25em] px-4 py-2 border transition-all duration-200
							${
								active === c
									? "border-gold bg-gold/10 text-gold"
									: "border-border text-disabledGray hover:border-gold/40 hover:text-bone"
							}`}
						>
							{c}
						</button>
					))}
				</div>

				{/* Product grid */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-w-6xl mx-auto">
					{filtered.map((p) => (
						<article
							key={p.id}
							className={`relative bg-cardBg border p-6 flex flex-col gap-4 transition-all duration-300
							${p.popular ? "border-gold" : "border-border hover:border-gold/60"}`}
						>
							{p.popular && (
								<span className="absolute -top-2 left-6 text-[9px] uppercase tracking-[0.3em] bg-gold text-ink px-2 py-0.5 font-bold">
									Popüler
								</span>
							)}
							<div className="text-gold/70 group-hover:text-goldLight">
								{p.icon}
							</div>
							<div className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
								{p.category}
							</div>
							<h3 className="font-display text-bone text-lg font-semibold leading-snug">
								{p.name}
							</h3>
							<p className="text-disabledGray text-xs leading-relaxed flex-1">
								{p.description}
							</p>
							<div className="flex items-end justify-between pt-3 border-t border-border">
								<div>
									<div className="text-[10px] uppercase tracking-widest text-disabledGray">
										Fiyat
									</div>
									<div className="font-display text-2xl font-bold text-gold">
										{p.priceLabel}
									</div>
								</div>
								<button
									type="button"
									className="inline-flex items-center gap-2 px-4 py-2 bg-blood
									text-bone text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm
									border border-blood hover:bg-gold hover:text-ink hover:border-gold
									active:scale-[0.97] transition-all duration-200"
								>
									<FaShoppingCart size={11} />
									Satın Al
								</button>
							</div>
						</article>
					))}
				</div>

				<p className="text-center text-xs text-disabledGray mt-12 max-w-2xl mx-auto leading-relaxed">
					Tüm satın alımlar SSL korumalı ödeme altyapısı üzerinden yapılır.
					Sorun yaşarsan{" "}
					<a href="/iletisim" className="text-gold hover:underline">
						iletişim
					</a>{" "}
					sayfasından destek alabilirsin.
				</p>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
