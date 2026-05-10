"use client";

import React, { useMemo, useState } from "react";
import {
	FaTrash,
	FaReply,
	FaCheckCircle,
	FaClock,
	FaEnvelope,
	FaTimesCircle,
	FaUserShield,
} from "react-icons/fa";

import { AdminShell } from "@/components/AdminShell";
import { useCMS, type SupportTicket } from "@/contexts/CMSContext";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

type StatusFilter = "all" | "open" | "answered" | "closed";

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

function formatDateTime(iso: string): string {
	return new Date(iso).toLocaleString("tr-TR", {
		day: "2-digit",
		month: "short",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export default function SupportAdminPage() {
	const { tickets, replyTicket, updateTicketStatus, deleteTicket } = useCMS();
	const { session } = useAdminAuth();
	const [filter, setFilter] = useState<StatusFilter>("all");
	const [activeId, setActiveId] = useState<string | null>(null);
	const [replyText, setReplyText] = useState("");
	const [submitting, setSubmitting] = useState(false);

	const filtered = useMemo(() => {
		const sorted = [...tickets].sort(
			(a, b) =>
				new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
		);
		if (filter === "all") return sorted;
		return sorted.filter((t) => t.status === filter);
	}, [tickets, filter]);

	const active = tickets.find((t) => t.id === activeId) ?? null;

	const counts = useMemo(
		() => ({
			all: tickets.length,
			open: tickets.filter((t) => t.status === "open").length,
			answered: tickets.filter((t) => t.status === "answered").length,
			closed: tickets.filter((t) => t.status === "closed").length,
		}),
		[tickets],
	);

	const handleSendReply = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!active || !replyText.trim()) return;
		setSubmitting(true);
		await new Promise((r) => setTimeout(r, 400));
		replyTicket(active.id, replyText.trim(), session?.username ?? "GM", "gm");
		setReplyText("");
		setSubmitting(false);
	};

	const handleClose = (id: string) => {
		if (confirm("Bu talep kapatılsın mı?")) {
			updateTicketStatus(id, "closed");
		}
	};

	const handleReopen = (id: string) => {
		updateTicketStatus(id, "open");
	};

	const handleDelete = (id: string) => {
		if (confirm("Bu talep KALICI silinecek. Emin misin?")) {
			deleteTicket(id);
			if (activeId === id) setActiveId(null);
		}
	};

	const filters: Array<{ key: StatusFilter; label: string; count: number }> = [
		{ key: "all", label: "Tümü", count: counts.all },
		{ key: "open", label: "Açık", count: counts.open },
		{ key: "answered", label: "Cevaplandı", count: counts.answered },
		{ key: "closed", label: "Kapalı", count: counts.closed },
	];

	return (
		<AdminShell
			title="Destek Talepleri"
			subtitle="İletişim formundan gönderilen mesajlar buraya düşer. GM olarak cevap yazabilir, talebi kapatabilirsin."
		>
			{/* Filter pills */}
			<div className="flex gap-2 flex-wrap mb-6">
				{filters.map((f) => (
					<button
						key={f.key}
						type="button"
						onClick={() => {
							setFilter(f.key);
							setActiveId(null);
						}}
						className={`inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] px-4 py-2 border
						transition-colors
						${
							filter === f.key
								? "border-gold bg-gold/10 text-gold"
								: "border-border text-disabledGray hover:border-gold/40 hover:text-bone"
						}`}
					>
						{f.label}
						<span className="bg-darkBg px-1.5 py-0.5 rounded-full text-[9px] min-w-[20px] text-center">
							{f.count}
						</span>
					</button>
				))}
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
				{/* Ticket list */}
				<aside className="bg-cardBg border border-border max-h-[70vh] overflow-y-auto">
					{filtered.length === 0 ? (
						<div className="p-10 text-center text-disabledGray text-sm">
							<FaEnvelope
								size={24}
								className="mx-auto mb-3 text-disabledGray/50"
							/>
							{filter === "all"
								? "Henüz destek talebi yok."
								: `${
										statusMeta[filter as keyof typeof statusMeta]?.label ?? ""
								  } talep yok.`}
						</div>
					) : (
						<ul className="flex flex-col">
							{filtered.map((t) => {
								const meta = statusMeta[t.status];
								const isActive = t.id === activeId;
								return (
									<li key={t.id}>
										<button
											type="button"
											onClick={() => setActiveId(t.id)}
											className={`w-full text-left p-4 border-b border-border last:border-0
											transition-colors
											${
												isActive
													? "bg-darkBg border-l-2 border-l-gold"
													: "hover:bg-darkBg/50 border-l-2 border-l-transparent"
											}`}
										>
											<div className="flex items-start justify-between gap-2 mb-2">
												<span
													className={`inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.25em] px-2 py-0.5 border ${meta.color}`}
												>
													{meta.icon}
													{meta.label}
												</span>
												<span className="text-[10px] text-disabledGray">
													{formatDateTime(t.createdAt)}
												</span>
											</div>
											<div className="text-bone text-sm font-semibold truncate">
												{t.subject}
											</div>
											<div className="text-disabledGray text-xs mt-1 truncate">
												{t.name} · {t.email}
											</div>
											{t.replies.length > 0 && (
												<div className="text-[10px] text-gold mt-2">
													{t.replies.length} mesaj
												</div>
											)}
										</button>
									</li>
								);
							})}
						</ul>
					)}
				</aside>

				{/* Active ticket detail */}
				<section className="bg-cardBg border border-border min-h-[70vh] flex flex-col">
					{!active ? (
						<div className="flex-1 flex items-center justify-center text-disabledGray text-sm p-10 text-center">
							Sol taraftan bir talep seç.
						</div>
					) : (
						<>
							{/* Header */}
							<div className="border-b border-border p-6">
								<div className="flex items-start justify-between gap-3 flex-wrap mb-3">
									<div className="flex items-center gap-2">
										<span
											className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.25em] px-2.5 py-1 border ${
												statusMeta[active.status].color
											}`}
										>
											{statusMeta[active.status].icon}
											{statusMeta[active.status].label}
										</span>
										<span className="text-[10px] text-disabledGray">
											{formatDateTime(active.createdAt)}
										</span>
									</div>
									<div className="flex gap-1.5">
										{active.status !== "closed" ? (
											<button
												type="button"
												onClick={() => handleClose(active.id)}
												className="px-3 py-1.5 border border-border text-disabledGray text-[10px] uppercase tracking-[0.25em] font-semibold hover:border-gold hover:text-gold transition-colors"
											>
												Kapat
											</button>
										) : (
											<button
												type="button"
												onClick={() => handleReopen(active.id)}
												className="px-3 py-1.5 border border-border text-disabledGray text-[10px] uppercase tracking-[0.25em] font-semibold hover:border-gold hover:text-gold transition-colors"
											>
												Yeniden Aç
											</button>
										)}
										<button
											type="button"
											onClick={() => handleDelete(active.id)}
											aria-label="Sil"
											className="w-8 h-8 flex items-center justify-center border border-border text-disabledGray hover:text-blood hover:border-blood transition-colors"
										>
											<FaTrash size={11} />
										</button>
									</div>
								</div>
								<h2 className="font-display text-xl md:text-2xl text-bone font-bold leading-tight mb-2">
									{active.subject}
								</h2>
								<div className="text-disabledGray text-xs">
									<span className="text-bone font-semibold">{active.name}</span>
									{" · "}
									<a
										href={`mailto:${active.email}`}
										className="text-gold hover:underline"
									>
										{active.email}
									</a>
								</div>
							</div>

							{/* Conversation */}
							<div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
								{/* Original message */}
								<article className="bg-darkBg border border-border p-5">
									<div className="flex items-center justify-between mb-3">
										<div className="flex items-center gap-2 text-xs">
											<div className="w-7 h-7 bg-cardBg border border-border flex items-center justify-center font-display text-bone font-bold text-xs">
												{active.name.charAt(0).toUpperCase()}
											</div>
											<span className="text-bone font-semibold">
												{active.name}
											</span>
											<span className="text-disabledGray text-[10px]">
												{formatDateTime(active.createdAt)}
											</span>
										</div>
									</div>
									<p className="text-disabledGray text-sm leading-relaxed whitespace-pre-wrap">
										{active.message}
									</p>
								</article>

								{/* Replies */}
								{active.replies.map((r) => (
									<article
										key={r.id}
										className={`border p-5 ${
											r.from === "gm"
												? "bg-gold/5 border-gold/30 ml-0 md:ml-8"
												: "bg-darkBg border-border"
										}`}
									>
										<div className="flex items-center gap-2 mb-3 text-xs">
											{r.from === "gm" ? (
												<>
													<div className="w-7 h-7 bg-gold/10 border border-gold/40 text-gold flex items-center justify-center">
														<FaUserShield size={11} />
													</div>
													<span className="text-gold font-semibold">
														GM · {r.author}
													</span>
												</>
											) : (
												<>
													<div className="w-7 h-7 bg-cardBg border border-border flex items-center justify-center font-display text-bone font-bold text-xs">
														{r.author.charAt(0).toUpperCase()}
													</div>
													<span className="text-bone font-semibold">
														{r.author}
													</span>
												</>
											)}
											<span className="text-disabledGray text-[10px]">
												{formatDateTime(r.createdAt)}
											</span>
										</div>
										<p className="text-disabledGray text-sm leading-relaxed whitespace-pre-wrap">
											{r.message}
										</p>
									</article>
								))}
							</div>

							{/* Reply form */}
							{active.status !== "closed" && (
								<form
									onSubmit={handleSendReply}
									className="border-t border-border p-6 flex flex-col gap-3"
								>
									<label
										htmlFor="reply-text"
										className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold flex items-center gap-2"
									>
										<FaReply size={10} />
										GM Cevabı
									</label>
									<textarea
										id="reply-text"
										required
										rows={3}
										value={replyText}
										onChange={(e) => setReplyText(e.target.value)}
										disabled={submitting}
										placeholder="Cevabını buraya yaz..."
										className="w-full bg-darkBg border border-border px-3 py-2.5 text-bone text-sm
										leading-relaxed resize-y focus:outline-none focus:border-gold transition-colors
										disabled:opacity-50"
									/>
									<div className="flex justify-end">
										<button
											type="submit"
											disabled={submitting || !replyText.trim()}
											className="inline-flex items-center gap-2 px-5 py-2.5 bg-blood text-bone
											text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood
											hover:bg-gold hover:text-ink hover:border-gold
											disabled:opacity-50 disabled:cursor-not-allowed transition-all"
										>
											<FaReply size={11} />
											{submitting ? "Gönderiliyor..." : "Cevabı Gönder"}
										</button>
									</div>
								</form>
							)}
						</>
					)}
				</section>
			</div>
		</AdminShell>
	);
}
