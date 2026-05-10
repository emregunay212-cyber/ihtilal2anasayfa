"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { FaUser, FaShieldAlt, FaSearch, FaArrowRight } from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";

type CharClass = "Savaşçı" | "Sura" | "Ninja" | "Şaman";

interface AccountListing {
	id: number;
	character: string;
	level: number;
	charClass: CharClass;
	itemsCount: number;
	yang: string;
	price: string;
	seller: string;
	verified: boolean;
}

const listings: AccountListing[] = [
	{
		id: 1,
		character: "DragonLord99",
		level: 120,
		charClass: "Savaşçı",
		itemsCount: 84,
		yang: "2.4B",
		price: "₺850",
		seller: "GM-Trade",
		verified: true,
	},
	{
		id: 2,
		character: "ShadowMantra",
		level: 119,
		charClass: "Sura",
		itemsCount: 67,
		yang: "1.8B",
		price: "₺720",
		seller: "GM-Trade",
		verified: true,
	},
	{
		id: 3,
		character: "SilentBlade",
		level: 117,
		charClass: "Ninja",
		itemsCount: 52,
		yang: "950M",
		price: "₺520",
		seller: "Verified-Seller-1",
		verified: true,
	},
	{
		id: 4,
		character: "ForestSpirit",
		level: 115,
		charClass: "Şaman",
		itemsCount: 48,
		yang: "780M",
		price: "₺450",
		seller: "Verified-Seller-2",
		verified: true,
	},
	{
		id: 5,
		character: "IronWill",
		level: 110,
		charClass: "Savaşçı",
		itemsCount: 32,
		yang: "420M",
		price: "₺280",
		seller: "Verified-Seller-1",
		verified: true,
	},
	{
		id: 6,
		character: "DarkMantra",
		level: 105,
		charClass: "Sura",
		itemsCount: 28,
		yang: "300M",
		price: "₺220",
		seller: "GM-Trade",
		verified: true,
	},
];

const tabs = [
	{ label: "Ürünler", url: "/market", active: false },
	{ label: "Avantajlı Paketler", url: "/market/paketler", active: false },
	{ label: "Hesap Satışları", url: "/market/hesap-satisi", active: true },
	{ label: "Bonus Sistem", url: "/market/bonus", active: false },
];

const classColors: Record<CharClass, string> = {
	Savaşçı: "text-blood",
	Sura: "text-gold",
	Ninja: "text-bone",
	Şaman: "text-green",
};

export default function AccountSalesPage() {
	const [search, setSearch] = useState("");

	const filtered = useMemo(() => {
		if (!search.trim()) return listings;
		const q = search.toLowerCase();
		return listings.filter(
			(l) =>
				l.character.toLowerCase().includes(q) ||
				l.charClass.toLowerCase().includes(q),
		);
	}, [search]);

	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Resmi Pazar"
				title="Hesap Satışları"
				subtitle="Hazır karakterlerle hızlıca oyuna başla. Tüm satışlar GM ekibi tarafından doğrulanmıştır, dolandırıcılığa karşı korumalıdır."
				breadcrumb={[
					{ label: "Market", url: "/market" },
					{ label: "Hesap Satışları" },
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

				{/* Search */}
				<div className="max-w-3xl mx-auto mb-8">
					<div className="relative">
						<FaSearch
							size={12}
							className="absolute left-4 top-1/2 -translate-y-1/2 text-disabledGray"
						/>
						<input
							type="text"
							placeholder="Karakter veya sınıf ara..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="w-full bg-cardBg border border-border pl-11 pr-4 py-3 text-sm
							text-bone placeholder:text-disabledGray/60
							focus:outline-none focus:border-gold transition-colors"
						/>
					</div>
				</div>

				{/* Listings */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
					{filtered.map((l) => (
						<article
							key={l.id}
							className="bg-cardBg border border-border p-6 hover:border-gold/60 transition-all duration-300 group"
						>
							<div className="flex items-start justify-between gap-4 mb-5">
								<div className="flex items-center gap-3">
									<div className="w-12 h-12 flex items-center justify-center bg-darkBg border border-border">
										<FaUser className="text-gold/70" size={16} />
									</div>
									<div>
										<div className="font-display text-lg font-bold text-bone group-hover:text-goldLight transition-colors">
											{l.character}
										</div>
										<div className="flex items-center gap-2 text-xs">
											<span
												className={`font-semibold ${classColors[l.charClass]}`}
											>
												{l.charClass}
											</span>
											<span className="text-disabledGray">·</span>
											<span className="text-disabledGray">Lvl {l.level}</span>
										</div>
									</div>
								</div>
								{l.verified && (
									<span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.25em] px-2 py-1 border border-gold/40 bg-gold/5 text-gold">
										<FaShieldAlt size={9} />
										Doğrulandı
									</span>
								)}
							</div>

							<div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
								<div>
									<div className="text-[10px] uppercase tracking-widest text-disabledGray mb-1">
										Item Sayısı
									</div>
									<div className="text-bone font-display font-bold">
										{l.itemsCount}
									</div>
								</div>
								<div>
									<div className="text-[10px] uppercase tracking-widest text-disabledGray mb-1">
										Yang
									</div>
									<div className="text-gold font-display font-bold">
										{l.yang}
									</div>
								</div>
							</div>

							<div className="flex items-end justify-between gap-3 pt-5">
								<div>
									<div className="text-[10px] uppercase tracking-widest text-disabledGray">
										Fiyat
									</div>
									<div className="font-display text-2xl font-bold text-bone">
										{l.price}
									</div>
									<div className="text-[10px] text-disabledGray mt-1">
										Satıcı:{" "}
										<span className="text-gold/80 font-semibold">
											{l.seller}
										</span>
									</div>
								</div>
								<button
									type="button"
									className="inline-flex items-center gap-2 px-4 py-2.5 bg-blood
									text-bone text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm
									border border-blood hover:bg-gold hover:text-ink hover:border-gold
									active:scale-[0.97] transition-all duration-200"
								>
									Satın Al
									<FaArrowRight size={10} />
								</button>
							</div>
						</article>
					))}
				</div>

				<div className="max-w-2xl mx-auto mt-14 bg-cardBg border border-border p-6 text-center">
					<h3 className="font-display text-bone text-lg font-semibold mb-2">
						Hesabını Satmak İster misin?
					</h3>
					<p className="text-disabledGray text-xs leading-relaxed mb-5">
						Karakterini güvenli ve hızlı bir şekilde satmak için resmi market
						üzerinden başvur. Komisyon: %10.
					</p>
					<Link
						href="/iletisim"
						className="inline-flex items-center gap-2 px-6 py-3 border border-gold/40
						text-gold text-xs uppercase tracking-[0.25em] font-semibold
						hover:bg-gold hover:text-ink transition-all duration-200"
					>
						Satış Başvurusu
						<FaArrowRight size={10} />
					</Link>
				</div>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
