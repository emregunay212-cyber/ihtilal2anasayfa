import React from "react";
import Link from "next/link";
import { FaCheck, FaShoppingCart } from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";

interface Bundle {
	tier: "Bronz" | "Gümüş" | "Altın" | "Elmas";
	price: string;
	originalPrice: string;
	saving: string;
	contents: string[];
	highlight?: boolean;
	accent: string;
}

const bundles: Bundle[] = [
	{
		tier: "Bronz",
		price: "₺49",
		originalPrice: "₺75",
		saving: "%35",
		contents: [
			"Premium 7 Gün",
			"50M Yang",
			"EXP Boost x2 (24 saat)",
			"5x Geri Çağırma Pergameni",
		],
		accent: "border-[#cd7f32]/40",
	},
	{
		tier: "Gümüş",
		price: "₺99",
		originalPrice: "₺160",
		saving: "%38",
		contents: [
			"Premium 15 Gün",
			"150M Yang",
			"EXP Boost x2 (3 gün)",
			"10x Geri Çağırma Pergameni",
			"3x Bonus Değiştirici",
		],
		accent: "border-lightGray/40",
	},
	{
		tier: "Altın",
		price: "₺189",
		originalPrice: "₺320",
		saving: "%41",
		contents: [
			"Premium 30 Gün",
			"400M Yang",
			"EXP Boost x3 (5 gün)",
			"25x Geri Çağırma Pergameni",
			"10x Bonus Değiştirici",
			"Sınırlı Altın Kostüm",
		],
		highlight: true,
		accent: "border-gold",
	},
	{
		tier: "Elmas",
		price: "₺349",
		originalPrice: "₺620",
		saving: "%44",
		contents: [
			"Premium 60 Gün",
			"1B Yang",
			"EXP Boost x4 (7 gün)",
			"50x Geri Çağırma Pergameni",
			"25x Bonus Değiştirici",
			"Sınırlı Elmas Kostüm Seti",
			"Özel İsim Rengi (kırmızı/altın)",
		],
		accent: "border-blood/60",
	},
];

const tabs = [
	{ label: "Ürünler", url: "/market", active: false },
	{ label: "Avantajlı Paketler", url: "/market/paketler", active: true },
	{ label: "Hesap Satışları", url: "/market/hesap-satisi", active: false },
	{ label: "Bonus Sistem", url: "/market/bonus", active: false },
];

export default function BundlesPage() {
	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Toplu Alım"
				title="Avantajlı Paketler"
				subtitle="Tek tek satın alma yerine paketlerimizle %35 - %44 arası tasarruf et. Hepsi anında karakterine yansır."
				breadcrumb={[
					{ label: "Market", url: "/market" },
					{ label: "Avantajlı Paketler" },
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

				{/* Bundle grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
					{bundles.map((b) => (
						<article
							key={b.tier}
							className={`relative bg-cardBg border ${b.accent} flex flex-col
							${b.highlight ? "lg:scale-105 shadow-[0_0_40px_rgba(201,169,97,0.15)]" : ""}`}
						>
							{b.highlight && (
								<div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.3em] bg-gold text-ink px-3 py-1 font-bold whitespace-nowrap">
									En Popüler
								</div>
							)}

							<div className="p-6 border-b border-border text-center">
								<div className="text-[10px] uppercase tracking-[0.4em] text-gold/80 mb-2">
									{b.tier} Paket
								</div>
								<div className="font-display text-4xl font-bold text-bone">
									{b.price}
								</div>
								<div className="flex items-center justify-center gap-2 mt-2">
									<span className="text-disabledGray text-xs line-through">
										{b.originalPrice}
									</span>
									<span className="text-blood text-xs font-bold">
										−{b.saving}
									</span>
								</div>
							</div>

							<ul className="flex-1 p-6 flex flex-col gap-3">
								{b.contents.map((line, i) => (
									<li
										key={i}
										className="flex items-start gap-2.5 text-xs text-disabledGray leading-relaxed"
									>
										<FaCheck
											size={10}
											className="text-gold flex-shrink-0 mt-0.5"
										/>
										<span>{line}</span>
									</li>
								))}
							</ul>

							<div className="p-6 pt-0">
								<button
									type="button"
									className="w-full inline-flex items-center justify-center gap-2 px-4 py-3
									bg-blood text-bone text-[10px] uppercase tracking-[0.25em] font-semibold
									rounded-sm border border-blood
									hover:bg-gold hover:text-ink hover:border-gold
									active:scale-[0.97] transition-all duration-200"
								>
									<FaShoppingCart size={11} />
									Paketi Al
								</button>
							</div>
						</article>
					))}
				</div>

				<p className="text-center text-xs text-disabledGray mt-12 max-w-2xl mx-auto leading-relaxed">
					Paketlerin içeriği seasonlar arasında değişebilir. Güncel içerik
					listesi her zaman bu sayfada gösterilir.
				</p>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
