"use client";

import React from "react";
import Link from "next/link";
import {
	FaNewspaper,
	FaImages,
	FaArrowRight,
	FaCalendarAlt,
	FaServer,
} from "react-icons/fa";

import { AdminShell } from "@/components/AdminShell";
import { useCMS } from "@/contexts/CMSContext";
import { SERVER_OPENING_DATE } from "@/mock/contents";

function daysUntil(iso: string): number {
	const target = new Date(iso).getTime();
	const now = Date.now();
	const ms = target - now;
	return ms > 0 ? Math.floor(ms / (1000 * 60 * 60 * 24)) : 0;
}

export default function AdminDashboard() {
	const { news, media } = useCMS();
	const remaining = daysUntil(SERVER_OPENING_DATE);
	const imageCount = media.filter((m) => m.type === "image").length;
	const videoCount = media.filter((m) => m.type === "video").length;

	const stats = [
		{
			icon: <FaNewspaper size={18} />,
			label: "Toplam Haber",
			value: news.length.toString(),
			href: "/admin/haberler",
		},
		{
			icon: <FaImages size={18} />,
			label: "Medya Dosyaları",
			value: media.length.toString(),
			href: "/admin/medya",
		},
		{
			icon: <FaCalendarAlt size={18} />,
			label: "Açılışa Kalan",
			value: `${remaining} gün`,
			href: "/",
		},
		{
			icon: <FaServer size={18} />,
			label: "Server Durumu",
			value: "Hazırlık",
			href: "/",
		},
	];

	return (
		<AdminShell
			title="Genel Bakış"
			subtitle={`Hoş geldin. Açılışa ${remaining} gün kaldı — son hazırlıklara odaklan.`}
		>
			{/* Stats */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border mb-10">
				{stats.map((s) => (
					<Link
						key={s.label}
						href={s.href}
						className="bg-cardBg p-6 hover:bg-darkBg/60 transition-colors group"
					>
						<div className="flex items-center justify-between mb-4">
							<span className="text-gold/70 group-hover:text-gold transition-colors">
								{s.icon}
							</span>
							<FaArrowRight
								size={11}
								className="text-disabledGray group-hover:text-gold group-hover:translate-x-1 transition-all"
							/>
						</div>
						<div className="font-display text-3xl font-bold text-bone mb-1">
							{s.value}
						</div>
						<div className="text-[10px] uppercase tracking-[0.25em] text-disabledGray">
							{s.label}
						</div>
					</Link>
				))}
			</div>

			{/* Actions grid */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* News quick access */}
				<section className="bg-cardBg border border-border p-6">
					<div className="flex items-center justify-between mb-5">
						<h2 className="font-display text-bone text-lg font-bold flex items-center gap-2">
							<FaNewspaper className="text-gold" size={14} />
							Son Haberler
						</h2>
						<Link
							href="/admin/haberler"
							className="text-[10px] uppercase tracking-[0.25em] text-disabledGray hover:text-gold transition-colors"
						>
							Tümünü Yönet →
						</Link>
					</div>
					{news.length === 0 ? (
						<p className="text-disabledGray text-sm py-6 text-center">
							Henüz haber yok.{" "}
							<Link
								href="/admin/haberler"
								className="text-gold hover:underline"
							>
								Yeni ekle
							</Link>
						</p>
					) : (
						<ul className="flex flex-col">
							{news.slice(0, 4).map((n) => (
								<li
									key={n.id}
									className="flex items-start justify-between gap-3 py-3 border-b border-border last:border-0"
								>
									<div className="min-w-0">
										<div className="text-bone text-sm font-semibold truncate">
											{n.title}
										</div>
										<div className="text-disabledGray text-xs mt-0.5">
											{new Date(n.date).toLocaleDateString("tr-TR")} ·{" "}
											{n.category}
										</div>
									</div>
								</li>
							))}
						</ul>
					)}
				</section>

				{/* Media quick access */}
				<section className="bg-cardBg border border-border p-6">
					<div className="flex items-center justify-between mb-5">
						<h2 className="font-display text-bone text-lg font-bold flex items-center gap-2">
							<FaImages className="text-gold" size={14} />
							Medya Özeti
						</h2>
						<Link
							href="/admin/medya"
							className="text-[10px] uppercase tracking-[0.25em] text-disabledGray hover:text-gold transition-colors"
						>
							Yükle →
						</Link>
					</div>

					<div className="grid grid-cols-2 gap-3 mb-4">
						<div className="bg-darkBg border border-border p-4 text-center">
							<div className="font-display text-2xl text-bone font-bold">
								{imageCount}
							</div>
							<div className="text-[10px] uppercase tracking-[0.25em] text-disabledGray mt-1">
								Resim
							</div>
						</div>
						<div className="bg-darkBg border border-border p-4 text-center">
							<div className="font-display text-2xl text-bone font-bold">
								{videoCount}
							</div>
							<div className="text-[10px] uppercase tracking-[0.25em] text-disabledGray mt-1">
								Video
							</div>
						</div>
					</div>

					<p className="text-disabledGray text-xs leading-relaxed">
						Resim ve video dosyalarını medya bölümünden yükleyebilirsin.
						Yüklenen medya, haber yazarken ya da galeriye eklenirken
						kullanılabilir.
					</p>
				</section>

				{/* Pre-launch checklist */}
				<section className="lg:col-span-2 bg-cardBg border border-border p-6">
					<h2 className="font-display text-bone text-lg font-bold mb-5">
						Açılış Hazırlık Listesi
					</h2>
					<ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-sm">
						{[
							{ done: true, text: "Server altyapısı kuruldu" },
							{ done: true, text: "Web sitesi yayında" },
							{ done: true, text: "Discord topluluğu açık" },
							{ done: false, text: "İlk hafta etkinlik takvimi finalize" },
							{ done: false, text: "Lansman tanıtım videosu" },
							{ done: false, text: "Stress testi (kapasitite)" },
							{ done: false, text: "Bonus kod kampanyası" },
							{ done: false, text: "Resmi yayın planı" },
						].map((item, idx) => (
							<li
								key={idx}
								className={`flex items-start gap-3 ${
									item.done ? "text-disabledGray line-through" : "text-bone"
								}`}
							>
								<span
									className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${
										item.done ? "bg-gold" : "bg-blood"
									}`}
								/>
								<span>{item.text}</span>
							</li>
						))}
					</ul>
				</section>
			</div>
		</AdminShell>
	);
}
