"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
	FaCheckCircle,
	FaClock,
	FaTimesCircle,
	FaUserShield,
	FaReply,
	FaEnvelope,
	FaCopy,
	FaCheck,
} from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";
import { useCMS, type SupportTicket } from "@/contexts/CMSContext";

const statusMeta: Record<
	SupportTicket["status"],
	{ label: string; color: string; icon: React.ReactNode }
> = {
	open: {
		label: "Açık · GM Cevabı Bekleniyor",
		color: "text-blood border-blood/40 bg-blood/5",
		icon: <FaClock size={11} />,
	},
	answered: {
		label: "GM Cevapladı",
		color: "text-gold border-gold/40 bg-gold/5",
		icon: <FaCheckCircle size={11} />,
	},
	closed: {
		label: "Kapatıldı",
		color: "text-disabledGray border-disabledGray/40 bg-disabledGray/5",
		icon: <FaTimesCircle size={11} />,
	},
};

function formatDateTime(iso: string): string {
	return new Date(iso).toLocaleString("tr-TR", {
		day: "2-digit",
		month: "long",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export default function TicketDetailPage() {
	const params = useParams<{ id: string }>();
	const ticketId = params?.id ?? "";
	const { tickets, replyTicket, isReady } = useCMS();
	const [replyText, setReplyText] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [copied, setCopied] = useState(false);

	const ticket = tickets.find((t) => t.id === ticketId) ?? null;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!ticket || !replyText.trim()) return;
		setSubmitting(true);
		await new Promise((r) => setTimeout(r, 400));
		replyTicket(ticket.id, replyText.trim(), ticket.name, "user");
		setReplyText("");
		setSubmitting(false);
	};

	const copyId = async () => {
		try {
			await navigator.clipboard.writeText(ticketId);
			setCopied(true);
			setTimeout(() => setCopied(false), 1500);
		} catch {
			// noop
		}
	};

	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Destek Talebi"
				title={ticket?.subject ?? "Talep Detayı"}
				subtitle="Talebinin durumunu, GM cevaplarını ve kendi yanıtlarını burada görebilirsin. Bu sayfa otomatik olarak güncellenir."
				breadcrumb={[
					{ label: "İletişim", url: "/iletisim" },
					{ label: "Talep" },
				]}
			/>

			<main className="container mx-auto px-4 py-12">
				{!isReady ? (
					<div className="text-center text-disabledGray text-sm py-20">
						Yükleniyor...
					</div>
				) : !ticket ? (
					<div className="max-w-xl mx-auto bg-cardBg border border-border p-10 text-center">
						<FaEnvelope
							size={28}
							className="mx-auto mb-4 text-disabledGray/50"
						/>
						<h2 className="font-display text-xl text-bone font-bold mb-3">
							Talep Bulunamadı
						</h2>
						<p className="text-disabledGray text-sm leading-relaxed mb-6">
							Bu takip numarasıyla bir talep yok. Numarayı doğru girdiğinden
							emin ol ya da yeni bir talep oluştur.
						</p>
						<Link
							href="/iletisim"
							className="inline-flex items-center gap-2 px-6 py-3 border border-gold/40
							text-gold text-xs uppercase tracking-[0.25em] font-semibold
							hover:bg-gold hover:text-ink transition-all duration-200"
						>
							İletişim Sayfasına Dön
						</Link>
					</div>
				) : (
					<div className="max-w-3xl mx-auto">
						{/* Status + ID strip */}
						<div className="bg-cardBg border border-border p-5 mb-6 flex items-center justify-between flex-wrap gap-3">
							<div className="flex items-center gap-3 flex-wrap">
								<span
									className={`inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] px-3 py-1.5 border ${
										statusMeta[ticket.status].color
									}`}
								>
									{statusMeta[ticket.status].icon}
									{statusMeta[ticket.status].label}
								</span>
								<span className="text-disabledGray text-xs">
									{formatDateTime(ticket.createdAt)}
								</span>
							</div>
							<button
								type="button"
								onClick={copyId}
								className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] px-3 py-1.5
								border border-border text-disabledGray hover:text-gold hover:border-gold transition-colors"
								title="Takip numarasını kopyala"
							>
								{copied ? (
									<>
										<FaCheck size={10} />
										Kopyalandı
									</>
								) : (
									<>
										<FaCopy size={10} />#{ticketId.slice(-8).toUpperCase()}
									</>
								)}
							</button>
						</div>

						{/* Subject */}
						<div className="mb-8">
							<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
								Konu
							</div>
							<h2 className="font-display text-2xl md:text-3xl text-bone font-bold leading-tight">
								{ticket.subject}
							</h2>
							<div className="text-disabledGray text-sm mt-2">
								<span className="text-bone font-semibold">{ticket.name}</span> ·{" "}
								<a
									href={`mailto:${ticket.email}`}
									className="text-gold hover:underline"
								>
									{ticket.email}
								</a>
							</div>
						</div>

						{/* Conversation */}
						<div className="flex flex-col gap-4 mb-8">
							{/* Original message */}
							<article className="bg-cardBg border border-border p-5">
								<div className="flex items-center gap-2 mb-3 text-xs">
									<div className="w-8 h-8 bg-darkBg border border-border flex items-center justify-center font-display text-bone font-bold text-xs">
										{ticket.name.charAt(0).toUpperCase()}
									</div>
									<span className="text-bone font-semibold">{ticket.name}</span>
									<span className="text-disabledGray text-[10px]">
										{formatDateTime(ticket.createdAt)}
									</span>
									<span className="ml-auto text-[9px] uppercase tracking-[0.25em] text-disabledGray border border-border px-2 py-0.5">
										İlk Mesaj
									</span>
								</div>
								<p className="text-disabledGray text-sm leading-relaxed whitespace-pre-wrap pt-3 border-t border-border">
									{ticket.message}
								</p>
							</article>

							{/* Replies */}
							{ticket.replies.map((r) => (
								<article
									key={r.id}
									className={`border p-5 ${
										r.from === "gm"
											? "bg-gold/5 border-gold/30 ml-0 md:ml-12"
											: "bg-cardBg border-border md:mr-12"
									}`}
								>
									<div className="flex items-center gap-2 mb-3 text-xs">
										{r.from === "gm" ? (
											<>
												<div className="w-8 h-8 bg-gold/10 border border-gold/40 text-gold flex items-center justify-center">
													<FaUserShield size={11} />
												</div>
												<span className="text-gold font-semibold">
													GM · {r.author}
												</span>
											</>
										) : (
											<>
												<div className="w-8 h-8 bg-darkBg border border-border flex items-center justify-center font-display text-bone font-bold text-xs">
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
									<p className="text-disabledGray text-sm leading-relaxed whitespace-pre-wrap pt-3 border-t border-border">
										{r.message}
									</p>
								</article>
							))}
						</div>

						{/* Reply form (only if not closed) */}
						{ticket.status !== "closed" ? (
							<form
								onSubmit={handleSubmit}
								className="bg-cardBg border border-border p-6 flex flex-col gap-4"
							>
								<div>
									<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2 flex items-center gap-2">
										<FaReply size={10} />
										Yanıt Yaz
									</div>
									<p className="text-disabledGray text-xs">
										GM cevabını gördükten sonra ek bilgi verebilir veya yeni bir
										soru sorabilirsin.
									</p>
								</div>
								<textarea
									required
									rows={4}
									value={replyText}
									onChange={(e) => setReplyText(e.target.value)}
									disabled={submitting}
									placeholder="Mesajını buraya yaz..."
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
										{submitting ? "Gönderiliyor..." : "Gönder"}
									</button>
								</div>
							</form>
						) : (
							<div className="bg-cardBg border border-border p-6 text-center">
								<FaTimesCircle
									size={20}
									className="mx-auto mb-2 text-disabledGray"
								/>
								<p className="text-disabledGray text-sm">
									Bu talep kapatılmış. Yeni bir konu için
									<Link
										href="/iletisim"
										className="text-gold hover:underline mx-1"
									>
										yeni talep
									</Link>
									oluşturabilirsin.
								</p>
							</div>
						)}

						<p className="text-center text-[10px] text-disabledGray mt-6 tracking-wide">
							Takip numaranı kaybetme — bu sayfa URL&apos;si üzerinden tekrar
							ulaşabilirsin
						</p>
					</div>
				)}
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
