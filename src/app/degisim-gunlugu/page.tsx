import React from "react";
import { FaPlus, FaWrench, FaTimes } from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";

interface ChangeEntry {
	type: "added" | "fixed" | "removed";
	text: string;
}

interface PatchEntry {
	version: string;
	date: string;
	title: string;
	changes: ChangeEntry[];
}

const patches: PatchEntry[] = [
	{
		version: "v2.1.5",
		date: "2026-05-05",
		title: "Sınıf Dengesi & PvP İyileştirmeleri",
		changes: [
			{
				type: "fixed",
				text: "Sura mantra hasarı %5 azaltıldı (PvP dengesi için)",
			},
			{
				type: "fixed",
				text: "Ninja kritik vuruş cooldown 3sn → 4sn'ye çıkarıldı",
			},
			{
				type: "added",
				text: "Yeni Kanlı Ay etkinliği — haftalık özel ödüller",
			},
			{ type: "added", text: "Kara Ejder bossuna yeni drop tablosu eklendi" },
			{ type: "fixed", text: "Lonca savaşı bayrak yakalama bug'ı düzeltildi" },
		],
	},
	{
		version: "v2.1.4",
		date: "2026-04-22",
		title: "Yeni Custom Item & Boss Mekaniği",
		changes: [
			{ type: "added", text: "Ejder Pulu Zırhı +9 sınırlı sayıda eklendi" },
			{ type: "added", text: "Cehennem Şövalyesi bossu için yeni mekanikler" },
			{ type: "fixed", text: "Yang sistemindeki yuvarlama hatası düzeltildi" },
			{ type: "removed", text: "Eski Bonusi 2 etkinliği kaldırıldı" },
		],
	},
	{
		version: "v2.1.3",
		date: "2026-04-08",
		title: "Performans & Anti-Hack Güncellemesi",
		changes: [
			{ type: "added", text: "Yeni anti-hack koruma katmanı entegre edildi" },
			{
				type: "fixed",
				text: "Sunucu lag'i %40 azaltıldı (network optimizasyonu)",
			},
			{
				type: "fixed",
				text: "Karakter takılma sorunu giderildi (Ejder Vadisi)",
			},
			{ type: "added", text: "Discord OAuth entegrasyonu siteye eklendi" },
		],
	},
	{
		version: "v2.1.2",
		date: "2026-03-25",
		title: "Yeni Sezon Hazırlık Yaması",
		changes: [
			{ type: "added", text: "Yeni sezon için hazırlık altyapısı kuruldu" },
			{
				type: "added",
				text: "5 yeni boss eklendi (sezon başlangıcında aktif olacak)",
			},
			{
				type: "fixed",
				text: "Lonca yetki sistemindeki tutarsızlıklar giderildi",
			},
		],
	},
	{
		version: "v2.1.1",
		date: "2026-03-10",
		title: "Stabilite & Hata Düzeltme",
		changes: [
			{
				type: "fixed",
				text: "Karakter silme sırasındaki crash bug'ı düzeltildi",
			},
			{ type: "fixed", text: "Market UI render bug'ları giderildi" },
			{ type: "fixed", text: "PvP arena sıralama tablosu düzeltildi" },
		],
	},
];

const typeMeta: Record<
	ChangeEntry["type"],
	{ icon: React.ReactNode; color: string; label: string }
> = {
	added: {
		icon: <FaPlus size={9} />,
		color: "text-green border-green/40 bg-green/5",
		label: "Eklendi",
	},
	fixed: {
		icon: <FaWrench size={9} />,
		color: "text-gold border-gold/40 bg-gold/5",
		label: "Düzeltildi",
	},
	removed: {
		icon: <FaTimes size={9} />,
		color: "text-blood border-blood/40 bg-blood/5",
		label: "Kaldırıldı",
	},
};

function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString("tr-TR", {
		day: "2-digit",
		month: "long",
		year: "numeric",
	});
}

export default function ChangelogPage() {
	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Sürüm Notları"
				title="Değişim Günlüğü"
				subtitle="Server'ımıza yapılan tüm güncelleme, hata düzeltme ve yeni özelliklerin kronolojik kaydı. En yeni güncellemeler en üstte."
				breadcrumb={[{ label: "Değişim Günlüğü" }]}
			/>

			<main className="container mx-auto px-4 py-16">
				<div className="max-w-3xl mx-auto">
					{/* Vertical timeline */}
					<div className="relative">
						<div className="absolute left-3 md:left-5 top-2 bottom-2 w-px bg-border" />

						<div className="flex flex-col gap-12">
							{patches.map((patch) => (
								<article
									key={patch.version}
									className="relative pl-12 md:pl-16"
								>
									{/* Timeline dot */}
									<div className="absolute left-1 md:left-3 top-1.5 w-5 h-5 rounded-full bg-darkBg border-2 border-gold flex items-center justify-center">
										<div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-slow" />
									</div>

									{/* Header */}
									<div className="flex items-baseline gap-3 flex-wrap mb-1">
										<span className="font-display text-2xl text-bone font-bold">
											{patch.version}
										</span>
										<span className="text-[10px] uppercase tracking-[0.25em] text-disabledGray">
											{formatDate(patch.date)}
										</span>
									</div>
									<h2 className="font-display text-lg text-gold font-semibold mb-5">
										{patch.title}
									</h2>

									{/* Changes */}
									<ul className="bg-cardBg border border-border flex flex-col">
										{patch.changes.map((change, idx) => {
											const meta = typeMeta[change.type];
											return (
												<li
													key={idx}
													className="flex items-start gap-3 px-5 py-4 border-b border-border last:border-0
													hover:bg-darkBg/40 transition-colors"
												>
													<span
														className={`inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 border flex-shrink-0 mt-0.5 ${meta.color}`}
													>
														{meta.icon}
														{meta.label}
													</span>
													<span className="text-sm text-disabledGray leading-relaxed">
														{change.text}
													</span>
												</li>
											);
										})}
									</ul>
								</article>
							))}
						</div>
					</div>
				</div>

				<p className="text-center text-xs text-disabledGray mt-12 max-w-xl mx-auto">
					Yama önerisi veya bug bildirimi için{" "}
					<a href="/iletisim" className="text-gold hover:underline">
						destek
					</a>{" "}
					sayfasını kullanabilirsin.
				</p>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
