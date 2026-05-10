"use client";

import React, { useState } from "react";
import { FaKey, FaCheck, FaShieldAlt } from "react-icons/fa";

import { UserPanelShell } from "@/components/UserPanelShell";
import { useUserAuth } from "@/contexts/UserAuthContext";
import { PasswordInput } from "@/components/Form";

interface ApiResp {
	ok: boolean;
	error?: string;
}

interface FormState {
	current: string;
	newPass: string;
	confirm: string;
}

const initial: FormState = { current: "", newPass: "", confirm: "" };

export default function ChangePasswordPage() {
	const { account } = useUserAuth();
	const [form, setForm] = useState<FormState>(initial);
	const [submitting, setSubmitting] = useState(false);
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState<string | null>(null);

	if (!account) return null;

	const update = (key: keyof FormState, value: string) =>
		setForm((p) => ({ ...p, [key]: value }));

	const validate = (): string | null => {
		if (!form.current) return "Mevcut şifreyi gir";
		if (form.newPass.length < 6) return "Yeni şifre en az 6 karakter olmalı";
		if (form.newPass !== form.confirm) return "Şifreler eşleşmiyor";
		if (form.newPass === form.current)
			return "Yeni şifre eskisiyle aynı olamaz";
		return null;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const validationError = validate();
		if (validationError) {
			setError(validationError);
			return;
		}
		setError(null);
		setSubmitting(true);
		try {
			const res = await fetch("/api/auth/change-password", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					login: account.login,
					currentPassword: form.current,
					newPassword: form.newPass,
				}),
			});
			const data = (await res.json()) as ApiResp;
			if (!data.ok) {
				setError(data.error ?? "Güncelleme başarısız");
				setSubmitting(false);
				return;
			}
			setForm(initial);
			setSubmitting(false);
			setSuccess(true);
			setTimeout(() => setSuccess(false), 2500);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Bağlantı hatası");
			setSubmitting(false);
		}
	};

	return (
		<UserPanelShell
			title="Şifre Değiştir"
			subtitle="Hesabını korumak için güçlü ve benzersiz bir şifre kullan. En az 6 karakter, harf + rakam karışımı önerilir."
		>
			<div className="max-w-xl mx-auto">
				<section className="bg-cardBg border border-border p-6 md:p-10">
					<div className="flex items-center gap-3 mb-6">
						<div className="w-10 h-10 bg-darkBg border border-gold/40 text-gold flex items-center justify-center">
							<FaKey size={14} />
						</div>
						<div>
							<h2 className="font-display text-bone text-lg font-bold">
								Şifreni Güncelle
							</h2>
							<p className="text-disabledGray text-xs mt-0.5">
								Yeni şifre kaydedildikten sonra tekrar giriş yapman gerekmez.
							</p>
						</div>
					</div>

					<form onSubmit={handleSubmit} className="flex flex-col gap-5">
						<PasswordInput
							id="current-password"
							label="Mevcut Şifre"
							autoComplete="current-password"
							required
							value={form.current}
							onChange={(e) => update("current", e.target.value)}
							disabled={submitting || success}
						/>
						<PasswordInput
							id="new-password"
							label="Yeni Şifre"
							autoComplete="new-password"
							required
							minLength={6}
							value={form.newPass}
							onChange={(e) => update("newPass", e.target.value)}
							disabled={submitting || success}
						/>
						<PasswordInput
							id="confirm-password"
							label="Yeni Şifre Tekrar"
							autoComplete="new-password"
							required
							value={form.confirm}
							onChange={(e) => update("confirm", e.target.value)}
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
								Şifren başarıyla güncellendi
							</div>
						)}

						<button
							type="submit"
							disabled={submitting || success}
							className="mt-2 px-6 py-3.5 bg-blood text-bone font-semibold uppercase
							tracking-widest text-sm rounded-sm border border-blood
							hover:bg-gold hover:text-ink hover:border-gold
							disabled:opacity-50 disabled:cursor-not-allowed
							transition-all duration-200"
						>
							{submitting ? "Güncelleniyor..." : "Şifreyi Değiştir"}
						</button>
					</form>
				</section>

				{/* Tips */}
				<section className="mt-6 bg-cardBg border border-border p-6">
					<h3 className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3 flex items-center gap-2">
						<FaShieldAlt size={10} />
						Güvenli Şifre İpuçları
					</h3>
					<ul className="text-xs text-disabledGray leading-relaxed space-y-2">
						<li className="flex gap-2">
							<span className="text-gold">·</span>
							En az 8 karakter, büyük/küçük harf ve rakam karışımı
						</li>
						<li className="flex gap-2">
							<span className="text-gold">·</span>
							Doğum tarihi, isim gibi tahmin edilebilir bilgileri kullanma
						</li>
						<li className="flex gap-2">
							<span className="text-gold">·</span>
							Aynı şifreyi başka sitelerde tekrar kullanma
						</li>
						<li className="flex gap-2">
							<span className="text-gold">·</span>
							Şifreni asla GM ekibi dahil kimseyle paylaşma
						</li>
					</ul>
				</section>
			</div>
		</UserPanelShell>
	);
}
