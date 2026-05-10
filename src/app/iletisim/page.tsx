"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
	FaDiscord,
	FaEnvelope,
	FaHeadset,
	FaPaperPlane,
	FaArrowRight,
	FaClock,
	FaCheckCircle,
	FaTimesCircle,
} from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { Input } from "@/components/Form";
import { AuthModals } from "@/components/AuthModal";
import { useCMS, type SupportTicket } from "@/contexts/CMSContext";

interface FormState {
	name: string;
	email: string;
	subject: string;
	message: string;
}

const initial: FormState = { name: "", email: "", subject: "", message: "" };

const channels = [
	{
		icon: <FaDiscord size={20} />,
		title: "Discord",
		value: "discord.gg/ihtilal2",
		hint: "En hızlı yanıt — 7/24 aktif GM ekibi",
	},
	{
		icon: <FaEnvelope size={20} />,
		title: "E-posta",
		value: "destek@ihtilal2.com.tr",
		hint: "Ortalama yanıt: 2-4 saat",
	},
	{
		icon: <FaHeadset size={20} />,
		title: "Canlı Destek",
		value: "Hafta içi 10:00 — 23:00",
		hint: "Hafta sonu 12:00 — 02:00",
	},
];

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

export default function ContactPage() {
	const router = useRouter();
	const { addTicket, tickets, myTicketIds } = useCMS();
	const [form, setForm] = useState<FormState>(initial);
	const [submitting, setSubmitting] = useState(false);

	const update = (key: keyof FormState, value: string) =>
		setForm((p) => ({ ...p, [key]: value }));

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

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setSubmitting(true);
		await new Promise((r) => setTimeout(r, 600));
		const newTicket = addTicket({
			name: form.name.trim(),
			email: form.email.trim(),
			subject: form.subject.trim(),
			message: form.message.trim(),
		});
		setForm(initial);
		setSubmitting(false);
		router.push(`/talep/${newTicket.id}`);
	};

	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Bize Ulaş"
				title="İletişim"
				subtitle="Soru, görüş ve önerilerin için bize ulaşabilirsin. Aşağıdaki kanallardan birini kullan veya formu doldur — GM ekibi en kısa sürede yanıt verecektir."
				breadcrumb={[{ label: "İletişim" }]}
			/>

			<main className="container mx-auto px-4 py-16">
				{/* Önceki Taleplerim */}
				{myTickets.length > 0 && (
					<section className="max-w-5xl mx-auto mb-12">
						<div className="flex items-center gap-3 mb-5">
							<FaEnvelope className="text-gold" size={14} />
							<h2 className="font-display text-bone text-lg font-bold uppercase tracking-[0.15em]">
								Önceki Taleplerin
							</h2>
							<div className="flex-1 h-px bg-border" />
							<span className="text-xs text-disabledGray">
								{myTickets.length} talep
							</span>
						</div>

						<div className="bg-cardBg border border-border">
							{myTickets.slice(0, 5).map((t) => {
								const meta = statusMeta[t.status];
								const hasGmReply = t.replies.some((r) => r.from === "gm");
								return (
									<Link
										key={t.id}
										href={`/talep/${t.id}`}
										className="grid grid-cols-12 gap-3 px-5 py-4 items-center
										border-b border-border last:border-0 hover:bg-darkBg/40 transition-colors group"
									>
										<div className="col-span-12 md:col-span-2">
											<span
												className={`inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.25em] px-2 py-0.5 border ${meta.color}`}
											>
												{meta.icon}
												{meta.label}
											</span>
										</div>
										<div className="col-span-9 md:col-span-7">
											<div className="text-bone text-sm font-semibold truncate group-hover:text-goldLight transition-colors">
												{t.subject}
											</div>
											<div className="text-disabledGray text-xs mt-0.5 flex items-center gap-2">
												<span>{formatDate(t.createdAt)}</span>
												{hasGmReply && (
													<>
														<span>·</span>
														<span className="text-gold">
															{t.replies.length} mesaj
														</span>
													</>
												)}
											</div>
										</div>
										<div className="col-span-3 md:col-span-3 text-right text-[10px] text-disabledGray uppercase tracking-[0.2em] flex items-center justify-end gap-2">
											Görüntüle
											<FaArrowRight
												size={10}
												className="group-hover:translate-x-1 transition-transform text-gold"
											/>
										</div>
									</Link>
								);
							})}
						</div>
					</section>
				)}

				<div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10">
					<aside className="flex flex-col gap-px bg-border">
						{channels.map((ch) => (
							<div
								key={ch.title}
								className="bg-cardBg p-6 flex flex-col gap-3 hover:bg-darkBg transition-colors"
							>
								<div className="text-gold/70">{ch.icon}</div>
								<div className="text-[10px] uppercase tracking-[0.3em] text-disabledGray">
									{ch.title}
								</div>
								<div className="font-display text-bone text-base font-semibold">
									{ch.value}
								</div>
								<div className="text-disabledGray text-xs leading-relaxed">
									{ch.hint}
								</div>
							</div>
						))}
					</aside>

					<form
						onSubmit={handleSubmit}
						className="bg-cardBg border border-border p-6 md:p-10 flex flex-col gap-5"
					>
						<div className="mb-2">
							<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
								{myTickets.length > 0 ? "Yeni Talep" : "Destek Talebi"}
							</div>
							<h2 className="font-display text-2xl text-bone font-bold">
								Bize Yaz
							</h2>
							<p className="text-disabledGray text-xs mt-2 leading-relaxed">
								Mesajın doğrudan GM ekibine iletilir. Gönderdikten sonra takip
								numarası alacak ve cevabı kendi sayfanda göreceksin.
							</p>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
							<Input
								id="contact-name"
								label="Ad Soyad"
								required
								value={form.name}
								onChange={(e) => update("name", e.target.value)}
								disabled={submitting}
							/>
							<Input
								id="contact-email"
								label="E-posta"
								type="email"
								required
								value={form.email}
								onChange={(e) => update("email", e.target.value)}
								disabled={submitting}
							/>
						</div>

						<Input
							id="contact-subject"
							label="Konu"
							required
							value={form.subject}
							onChange={(e) => update("subject", e.target.value)}
							disabled={submitting}
						/>

						<div className="flex flex-col gap-1.5">
							<label
								htmlFor="contact-message"
								className="text-xs uppercase tracking-widest text-disabledGray font-semibold"
							>
								Mesaj
							</label>
							<textarea
								id="contact-message"
								required
								rows={6}
								value={form.message}
								onChange={(e) => update("message", e.target.value)}
								disabled={submitting}
								className="w-full bg-transparent text-bone placeholder:text-disabledGray/50
								border-0 border-b border-border px-0 py-2.5 text-sm leading-relaxed resize-y
								focus:outline-none focus:border-gold transition-colors duration-200
								disabled:opacity-50"
							/>
						</div>

						<button
							type="submit"
							disabled={submitting}
							className="mt-3 inline-flex items-center justify-center gap-2 px-6 py-3.5
							bg-blood text-bone font-semibold uppercase tracking-widest text-sm
							rounded-sm border border-blood
							hover:bg-gold hover:text-ink hover:border-gold
							active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed
							transition-all duration-200"
						>
							<FaPaperPlane size={13} />
							{submitting ? "Gönderiliyor..." : "Talebi Gönder"}
						</button>
					</form>
				</div>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
