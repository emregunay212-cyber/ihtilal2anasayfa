"use client";

import React from "react";
import Link from "next/link";
import { FaUserPlus, FaDownload, FaCalendarAlt, FaUsers } from "react-icons/fa";

import { UserPanelShell } from "@/components/UserPanelShell";
import { useUserAuth } from "@/contexts/UserAuthContext";
import { SERVER_OPENING_DATE } from "@/mock/contents";

interface PlaceholderCharacter {
	slot: number;
}

function daysUntil(iso: string): number {
	const ms = new Date(iso).getTime() - Date.now();
	return ms > 0 ? Math.floor(ms / (1000 * 60 * 60 * 24)) : 0;
}

export default function CharactersPage() {
	const { account } = useUserAuth();
	if (!account) return null;

	const remaining = daysUntil(SERVER_OPENING_DATE);
	const isOpen = remaining === 0;

	// Pre-launch: show 4 empty slots. Post-launch: would fetch from player DB.
	const slots: PlaceholderCharacter[] = [
		{ slot: 1 },
		{ slot: 2 },
		{ slot: 3 },
		{ slot: 4 },
	];

	return (
		<UserPanelShell
			title="Karakterlerim"
			subtitle={
				isOpen
					? "Hesabına bağlı tüm karakterler burada listelenir."
					: `Server henüz açık değil. Açılışta (15 Haziran) buradan karakterlerini göreceksin.`
			}
		>
			{!isOpen && (
				<div className="bg-cardBg border border-gold/30 p-6 mb-8 flex items-start gap-4">
					<div className="w-10 h-10 flex-shrink-0 bg-darkBg border border-gold/40 text-gold flex items-center justify-center">
						<FaCalendarAlt size={14} />
					</div>
					<div>
						<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-1">
							Açılışa {remaining} gün
						</div>
						<h2 className="font-display text-bone text-lg font-bold mb-2">
							Karakter oluşturma henüz aktif değil
						</h2>
						<p className="text-disabledGray text-xs leading-relaxed">
							15 Haziran 2026 · 20:00&apos;da kapılar açılıyor. Açılış anında
							istemciyi açtığında bu hesapla giriş yapıp karakterini
							oluşturabilirsin. İsmin{" "}
							<span className="text-bone font-mono">{account.login}</span>{" "}
							olarak rezerve edildi.
						</p>
					</div>
				</div>
			)}

			{/* Slot grid */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{slots.map((s) => (
					<article
						key={s.slot}
						className="relative bg-cardBg border border-dashed border-border p-6 aspect-[3/4]
						flex flex-col items-center justify-center gap-3 group hover:border-gold/40 transition-colors"
					>
						<div className="text-[9px] uppercase tracking-[0.3em] text-disabledGray">
							Slot {s.slot}
						</div>
						<div className="w-16 h-16 bg-darkBg border border-border flex items-center justify-center text-disabledGray/40 group-hover:text-gold/60 transition-colors">
							<FaUserPlus size={22} />
						</div>
						<div className="text-bone text-sm font-semibold text-center">
							Boş
						</div>
						<div className="text-[10px] text-disabledGray text-center">
							{isOpen
								? "Karakter oluşturmak için oyuna gir"
								: "Açılışta aktif olacak"}
						</div>
					</article>
				))}
			</div>

			{/* Action banner */}
			<div className="mt-10 bg-cardBg border border-border p-6 md:p-8 text-center">
				<FaUsers className="text-gold mx-auto mb-3" size={20} />
				<h3 className="font-display text-bone text-lg font-bold mb-2">
					Karakter Oluşturmaya Hazır mısın?
				</h3>
				<p className="text-disabledGray text-xs leading-relaxed max-w-md mx-auto mb-5">
					{isOpen
						? "İstemciyi başlat, hesap bilgilerinle giriş yap ve istediğin sınıfta karakterini yarat."
						: "İstemciyi şimdiden indirip açılış için hazırlan. 4 sınıf ve 8 alt branş seni bekliyor."}
				</p>
				<Link
					href="/#download"
					className="inline-flex items-center gap-2 px-6 py-3 bg-blood text-bone
					text-[11px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood
					hover:bg-gold hover:text-ink hover:border-gold transition-all"
				>
					<FaDownload size={11} />
					İstemciyi İndir
				</Link>
			</div>
		</UserPanelShell>
	);
}
