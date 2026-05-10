"use client";

import React, { useState } from "react";
import { FaUser, FaEnvelope, FaCheck } from "react-icons/fa";

import { UserPanelShell } from "@/components/UserPanelShell";
import { useUserAuth } from "@/contexts/UserAuthContext";
import { Input, PasswordInput } from "@/components/Form";

interface ApiResp {
	ok: boolean;
	error?: string;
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

export default function AccountInfoPage() {
	const { account, refresh } = useUserAuth();
	const [newEmail, setNewEmail] = useState("");
	const [confirmPass, setConfirmPass] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState<string | null>(null);

	if (!account) return null;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		setSubmitting(true);
		try {
			const res = await fetch("/api/auth/change-email", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					login: account.login,
					password: confirmPass,
					newEmail: newEmail.trim().toLowerCase(),
				}),
			});
			const data = (await res.json()) as ApiResp;
			if (!data.ok) {
				setError(data.error ?? "Güncelleme başarısız");
				setSubmitting(false);
				return;
			}
			await refresh();
			setSuccess(true);
			setNewEmail("");
			setConfirmPass("");
			setSubmitting(false);
			setTimeout(() => setSuccess(false), 2500);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Bağlantı hatası");
			setSubmitting(false);
		}
	};

	const fields: ReadonlyArray<readonly [string, string]> = [
		["Kullanıcı Adı", account.login],
		["E-posta", account.email],
		["Hesap Durumu", account.status === "OK" ? "Aktif" : account.status],
		["Bakiye", `${account.cash.toLocaleString("tr-TR")} ₵`],
		["Kayıt Tarihi", formatDateTime(account.createdAt)],
		[
			"Son Giriş",
			account.lastLoginAt ? formatDateTime(account.lastLoginAt) : "—",
		],
	];

	return (
		<UserPanelShell
			title="Hesap Bilgileri"
			subtitle="Hesabınla ilgili tüm detaylar burada. Kullanıcı adın değiştirilemez (oyun içi karakter sahibi)."
		>
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Account info card */}
				<section className="bg-cardBg border border-border p-6 md:p-8">
					<h2 className="font-display text-bone text-xl font-bold mb-6 flex items-center gap-2">
						<FaUser className="text-gold" size={14} />
						Hesap Detayları
					</h2>
					<div className="flex flex-col gap-px bg-border">
						{fields.map(([key, val]) => (
							<div
								key={key}
								className="bg-cardBg flex justify-between items-center px-4 py-3"
							>
								<span className="text-[10px] uppercase tracking-[0.25em] text-disabledGray">
									{key}
								</span>
								<span className="text-bone font-semibold text-sm text-right">
									{val}
								</span>
							</div>
						))}
					</div>
				</section>

				{/* Change email form */}
				<section className="bg-cardBg border border-border p-6 md:p-8">
					<h2 className="font-display text-bone text-xl font-bold mb-2 flex items-center gap-2">
						<FaEnvelope className="text-gold" size={14} />
						E-posta Değiştir
					</h2>
					<p className="text-disabledGray text-xs leading-relaxed mb-6">
						Yeni e-posta adresine bir doğrulama maili gönderilecektir. (Şu anki:{" "}
						<span className="text-bone">{account.email}</span>)
					</p>

					<form onSubmit={handleSubmit} className="flex flex-col gap-5">
						<Input
							id="new-email"
							label="Yeni E-posta"
							type="email"
							required
							value={newEmail}
							onChange={(e) => setNewEmail(e.target.value)}
							disabled={submitting || success}
						/>
						<PasswordInput
							id="confirm-password"
							label="Şifreni Onayla"
							autoComplete="current-password"
							required
							value={confirmPass}
							onChange={(e) => setConfirmPass(e.target.value)}
							disabled={submitting || success}
						/>

						{error && (
							<div className="px-4 py-3 border border-blood/40 bg-blood/5 text-blood text-xs">
								⚠ {error}
							</div>
						)}

						{success && (
							<div className="px-4 py-3 border border-green/40 bg-green/5 text-green text-xs flex items-center gap-2">
								<FaCheck size={11} />
								E-posta başarıyla güncellendi
							</div>
						)}

						<button
							type="submit"
							disabled={submitting || success || !newEmail || !confirmPass}
							className="mt-2 px-6 py-3 bg-blood text-bone text-[11px] uppercase
							tracking-[0.25em] font-semibold rounded-sm border border-blood
							hover:bg-gold hover:text-ink hover:border-gold
							disabled:opacity-50 disabled:cursor-not-allowed transition-all"
						>
							{submitting ? "Güncelleniyor..." : "E-postayı Güncelle"}
						</button>
					</form>
				</section>
			</div>
		</UserPanelShell>
	);
}
