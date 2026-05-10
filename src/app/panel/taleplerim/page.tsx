"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
	FaHeadset,
	FaArrowRight,
	FaClock,
	FaCheckCircle,
	FaTimesCircle,
	FaPlus,
} from "react-icons/fa";

import { UserPanelShell } from "@/components/UserPanelShell";
import { useUserAuth } from "@/contexts/UserAuthContext";
import { useCMS, type SupportTicket } from "@/contexts/CMSContext";

const statusMeta: Record<
	SupportTicket["status"],
	{ label: string; color: string; icon: React.ReactNode }
> = {
	open: {
		label: "Açık",
		color: "text-blood border-blood/40 bg-blood/5",
		icon: <FaClock size={9} />,
	},
	answered: {
		label: "Cevaplandı",
		color: "text-gold border-gold/40 bg-gold/5",
		icon: <FaCheckCircle size={9} />,
	},
	closed: {
		label: "Kapalı",
		color: "text-disabledGray border-disabledGray/40 bg-disabledGray/5",
		icon: <FaTimesCircle size={9} />,
	},
};

function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString("tr-TR", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
}

export default function MyTicketsPage() {
	const { account } = useUserAuth();
	const { tickets, myTicketIds } = useCMS();

	const myTickets = useMemo(
		() =>
			myTicketIds
				.map((id) => tickets.find((t) => t.id === id))
				.filter((t): t is SupportTicket => Boolean(t))
				.sort(
					(a, b) =>
						new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
				),
		[myTicketIds, tickets],
	);

	if (!account) return null;

	const counts = {
		all: myTickets.length,
		open: myTickets.filter((t) => t.status === "open").length,
		answered: myTickets.filter((t) => t.status === "answered").length,
		closed: myTickets.filter((t) => t.status === "closed").length,
	};

	return (
		<UserPanelShell
			title="Destek Taleplerim"
			subtitle="GM ekibine ilettiğin tüm talepler ve durumları. Her talebi tıklayıp konuşmayı görebilir, ek mesaj yazabilirsin."
		>
			{/* Stats */}
			<div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mb-8">
				{[
					{ label: "Toplam", count: counts.all, color: "text-bone" },
					{ label: "Açık", count: counts.open, color: "text-blood" },
					{ label: "Cevaplandı", count: counts.answered, color: "text-gold" },
					{ label: "Kapalı", count: counts.closed, color: "text-disabledGray" },
				].map((s) => (
					<div key={s.label} className="bg-cardBg p-5 text-center">
						<div className={`font-display text-2xl font-bold ${s.color}`}>
							{s.count}
						</div>
						<div className="text-[10px] uppercase tracking-[0.25em] text-disabledGray mt-1">
							{s.label}
						</div>
					</div>
				))}
			</div>

			<div className="flex justify-end mb-5">
				<Link
					href="/iletisim"
					className="inline-flex items-center gap-2 px-5 py-2.5 bg-blood text-bone
					text-[11px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood
					hover:bg-gold hover:text-ink hover:border-gold transition-all"
				>
					<FaPlus size={11} />
					Yeni Talep
				</Link>
			</div>

			{/* Ticket list */}
			{myTickets.length === 0 ? (
				<div className="bg-cardBg border border-border p-12 text-center">
					<FaHeadset size={28} className="mx-auto mb-3 text-disabledGray/40" />
					<h3 className="text-bone text-sm font-semibold mb-1">
						Henüz Talebin Yok
					</h3>
					<p className="text-disabledGray text-xs leading-relaxed max-w-sm mx-auto mb-5">
						Soru, sorun veya öneri için iletişim sayfasından GM ekibine
						ulaşabilirsin.
					</p>
					<Link
						href="/iletisim"
						className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/40
						text-gold text-[11px] uppercase tracking-[0.25em] font-semibold
						hover:bg-gold hover:text-ink transition-all"
					>
						Talep Oluştur
						<FaArrowRight size={10} />
					</Link>
				</div>
			) : (
				<div className="bg-cardBg border border-border">
					<div className="grid grid-cols-12 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
						<span className="col-span-2">Durum</span>
						<span className="col-span-5">Konu</span>
						<span className="col-span-2 hidden md:block">Mesaj</span>
						<span className="col-span-2 hidden md:block">Tarih</span>
						<span className="col-span-3 md:col-span-1 text-right">→</span>
					</div>
					{myTickets.map((t) => {
						const meta = statusMeta[t.status];
						return (
							<Link
								key={t.id}
								href={`/talep/${t.id}`}
								className="group grid grid-cols-12 gap-3 px-5 py-4 items-center
								border-b border-border last:border-0 hover:bg-darkBg/40 transition-colors"
							>
								<div className="col-span-2">
									<span
										className={`inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.25em] px-2 py-0.5 border ${meta.color}`}
									>
										{meta.icon}
										{meta.label}
									</span>
								</div>
								<div className="col-span-7 md:col-span-5 min-w-0">
									<div className="text-bone text-sm font-semibold truncate group-hover:text-goldLight transition-colors">
										{t.subject}
									</div>
									<div className="md:hidden text-disabledGray text-[10px] mt-0.5">
										{formatDate(t.createdAt)} · {t.replies.length} mesaj
									</div>
								</div>
								<div className="hidden md:block col-span-2 text-gold text-xs font-semibold">
									{t.replies.length > 0 ? `${t.replies.length} mesaj` : "—"}
								</div>
								<div className="hidden md:block col-span-2 text-disabledGray text-xs">
									{formatDate(t.createdAt)}
								</div>
								<div className="col-span-3 md:col-span-1 text-right">
									<FaArrowRight
										size={11}
										className="text-disabledGray group-hover:text-gold group-hover:translate-x-1 transition-all inline"
									/>
								</div>
							</Link>
						);
					})}
				</div>
			)}
		</UserPanelShell>
	);
}
