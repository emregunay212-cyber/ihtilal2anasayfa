"use client";

import React from "react";
import Link from "next/link";
import {
	FaCoins,
	FaUsers,
	FaCalendarAlt,
	FaCheckCircle,
	FaArrowRight,
	FaDownload,
	FaShoppingCart,
	FaHeadset,
} from "react-icons/fa";

import { UserPanelShell } from "@/components/UserPanelShell";
import { useUserAuth } from "@/contexts/UserAuthContext";
import { SERVER_OPENING_DATE } from "@/mock/contents";

function daysUntil(iso: string): number {
	const ms = new Date(iso).getTime() - Date.now();
	return ms > 0 ? Math.floor(ms / (1000 * 60 * 60 * 24)) : 0;
}

function formatDateTime(iso: string): string {
	return new Date(iso).toLocaleString("tr-TR", {
		day: "2-digit",
		month: "long",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export default function UserPanelDashboard() {
	const { account } = useUserAuth();
	if (!account) return null;

	const remaining = daysUntil(SERVER_OPENING_DATE);
	const isOpen = remaining === 0;

	const stats = [
		{
			icon: <FaCoins size={18} />,
			label: "Bakiye",
			value: `${account.cash.toLocaleString("tr-TR")} ₵`,
			href: "/panel/bakiye",
		},
		{
			icon: <FaUsers size={18} />,
			label: "Karakter",
			value: "0", // Pre-launch
			href: "/panel/karakterler",
		},
		{
			icon: <FaCheckCircle size={18} />,
			label: "Hesap Durumu",
			value: account.status === "OK" ? "Aktif" : account.status,
			href: "/panel/bilgilerim",
		},
		{
			icon: <FaCalendarAlt size={18} />,
			label: "Açılışa Kalan",
			value: `${remaining} gün`,
			href: "/",
		},
	];

	return (
		<UserPanelShell
			title={`Hoş geldin, ${account.login}`}
			subtitle={
				isOpen
					? "Server açık. İstemciyi indir ve cepheye git."
					: "Hesabın hazır. Açılış tarihinde bu hesapla giriş yapacaksın."
			}
		>
			{/* Stats */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border mb-8">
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
						<div className="font-display text-2xl md:text-3xl font-bold text-bone mb-1">
							{s.value}
						</div>
						<div className="text-[10px] uppercase tracking-[0.25em] text-disabledGray">
							{s.label}
						</div>
					</Link>
				))}
			</div>

			{/* Pre-launch banner OR play CTA */}
			{!isOpen && (
				<div className="mb-8 bg-cardBg border border-gold/30 p-6 md:p-8 relative overflow-hidden">
					<div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-2">
						Açılış · 15 Haziran 2026 · 20:00
					</div>
					<h2 className="font-display text-2xl md:text-3xl text-bone font-bold mb-3">
						Hesabın <span className="text-gold">{remaining} gün</span> sonra
						oyunda
					</h2>
					<p className="text-disabledGray text-sm leading-relaxed mb-5 max-w-2xl">
						Pre-register tamamlandı, ismin rezerve edildi. Açılışta aynı
						kullanıcı adı ve şifreyle oyuna giriş yapabilirsin. İstersen
						istemciyi şimdiden indirebilirsin.
					</p>
					<div className="flex flex-wrap gap-3">
						<Link
							href="/#download"
							className="inline-flex items-center gap-2 px-5 py-3 bg-blood text-bone
							text-[11px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood
							hover:bg-gold hover:text-ink hover:border-gold transition-all"
						>
							<FaDownload size={11} />
							İstemciyi İndir
						</Link>
						<Link
							href="/market"
							className="inline-flex items-center gap-2 px-5 py-3 border border-bone/30
							text-bone text-[11px] uppercase tracking-[0.25em] font-semibold
							hover:border-gold hover:text-gold transition-all"
						>
							<FaShoppingCart size={11} />
							Markete Göz At
						</Link>
					</div>
				</div>
			)}

			{/* Quick links */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<section className="bg-cardBg border border-border p-6">
					<h3 className="font-display text-bone text-lg font-bold mb-4 flex items-center gap-2">
						<FaCoins className="text-gold" size={14} />
						Bakiye İşlemleri
					</h3>
					<ul className="flex flex-col gap-3">
						<li className="flex justify-between items-center text-sm py-2 border-b border-border last:border-0">
							<span className="text-disabledGray">Kazanılan</span>
							<span className="text-gold font-display font-bold">
								{account.cash.toLocaleString("tr-TR")} ₵
							</span>
						</li>
						<li className="flex justify-between items-center text-sm py-2 border-b border-border last:border-0">
							<span className="text-disabledGray">Harcanan</span>
							<span className="text-bone font-display">0 ₵</span>
						</li>
						<li className="flex justify-between items-center text-sm py-2 border-b border-border last:border-0">
							<span className="text-disabledGray">İlk Yatırım Bonusu</span>
							<span className="text-blood font-bold">+%50</span>
						</li>
					</ul>
					<Link
						href="/panel/bakiye"
						className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold/80 hover:text-gold transition-colors"
					>
						Bakiyeye Git
						<FaArrowRight size={10} />
					</Link>
				</section>

				<section className="bg-cardBg border border-border p-6">
					<h3 className="font-display text-bone text-lg font-bold mb-4 flex items-center gap-2">
						<FaHeadset className="text-gold" size={14} />
						Hızlı Erişim
					</h3>
					<ul className="grid grid-cols-2 gap-2">
						{[
							{ label: "Bilgilerim", href: "/panel/bilgilerim" },
							{ label: "Şifre Değiştir", href: "/panel/sifre" },
							{ label: "Karakterler", href: "/panel/karakterler" },
							{ label: "Taleplerim", href: "/panel/taleplerim" },
							{ label: "Yeni Talep", href: "/iletisim" },
							{ label: "Discord", href: "#" },
						].map((q) => (
							<li key={q.label}>
								<Link
									href={q.href}
									className="block px-3 py-3 border border-border text-disabledGray text-[10px] uppercase tracking-[0.2em] font-semibold text-center
									hover:border-gold hover:text-gold transition-colors"
								>
									{q.label}
								</Link>
							</li>
						))}
					</ul>
				</section>
			</div>

			{/* Account meta footer */}
			<div className="mt-8 text-[10px] uppercase tracking-[0.25em] text-disabledGray text-center">
				Hesap oluşturuldu:{" "}
				<span className="text-bone">{formatDateTime(account.createdAt)}</span>
				{account.lastLoginAt && (
					<>
						{" · "}Son giriş:{" "}
						<span className="text-bone">
							{formatDateTime(account.lastLoginAt)}
						</span>
					</>
				)}
			</div>
		</UserPanelShell>
	);
}
