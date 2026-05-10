"use client";

import React, { useState } from "react";

import { Modal } from "@/components/Modal";
import { Input, PasswordInput, Checkbox } from "@/components/Form";
import { useAuthModal } from "@/contexts/AuthModalContext";
import { AuthSidePanel } from "./AuthSidePanel";

interface FormState {
	username: string;
	email: string;
	password: string;
	passwordConfirm: string;
	terms: boolean;
}

interface FormErrors {
	username?: string;
	email?: string;
	password?: string;
	passwordConfirm?: string;
	terms?: string;
	general?: string;
}

interface RegisterResponse {
	ok: boolean;
	error?: string;
	account?: { login: string };
}

const initialForm: FormState = {
	username: "",
	email: "",
	password: "",
	passwordConfirm: "",
	terms: false,
};

function validate(form: FormState): FormErrors {
	const errors: FormErrors = {};
	if (!/^[a-z0-9_]{4,16}$/.test(form.username)) {
		errors.username =
			"4-16 karakter, sadece a-z, 0-9 ve _ kullanılabilir (büyük harf yok)";
	}
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
		errors.email = "Geçerli bir e-posta adresi gir";
	}
	if (form.password.length < 6) {
		errors.password = "En az 6 karakter olmalı";
	}
	if (form.password !== form.passwordConfirm) {
		errors.passwordConfirm = "Şifreler eşleşmiyor";
	}
	if (!form.terms) {
		errors.terms = "Devam etmek için onayla";
	}
	return errors;
}

export function RegisterModal() {
	const { state, close, switchTo } = useAuthModal();
	const [form, setForm] = useState<FormState>(initialForm);
	const [errors, setErrors] = useState<FormErrors>({});
	const [submitting, setSubmitting] = useState(false);
	const [success, setSuccess] = useState(false);

	const isOpen = state === "register";

	const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
		setForm((prev) => ({ ...prev, [key]: value }));
		if (errors[key as keyof FormErrors] || errors.general) {
			setErrors((prev) => ({ ...prev, [key]: undefined, general: undefined }));
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const validation = validate(form);
		setErrors(validation);
		if (Object.keys(validation).length > 0) return;

		setSubmitting(true);
		try {
			const res = await fetch("/api/auth/register", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					login: form.username,
					password: form.password,
					email: form.email,
				}),
			});
			const data = (await res.json()) as RegisterResponse;
			if (!data.ok) {
				setErrors({ general: data.error ?? "Kayıt başarısız" });
				setSubmitting(false);
				return;
			}
			setSubmitting(false);
			setSuccess(true);
			setTimeout(() => {
				setSuccess(false);
				setForm(initialForm);
				close();
			}, 1800);
		} catch (err) {
			setSubmitting(false);
			setErrors({
				general: err instanceof Error ? err.message : "Bağlantı hatası",
			});
		}
	};

	if (!isOpen) return null;

	return (
		<Modal isOpen={isOpen} onClose={close} ariaLabel="Kayıt Ol">
			<AuthSidePanel
				title="Saflarımıza katıl"
				subtitle="İhtilal2 evrenine adım at. 15 Haziran açılışta hesabınla doğrudan oyna."
			/>

			<div className="flex-1 flex flex-col justify-center p-6 md:p-10 overflow-y-auto">
				<div className="max-w-sm mx-auto w-full">
					<div className="mb-8">
						<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
							Yeni Hesap
						</div>
						<h3 className="font-display text-3xl text-bone font-bold">
							Pre-Register
						</h3>
						<p className="text-xs text-disabledGray mt-2 leading-relaxed">
							Şimdi kayıt ol — açılışta hesabın hazır, isim rezerve edilir.
						</p>
					</div>

					<form onSubmit={handleSubmit} className="flex flex-col gap-5">
						<Input
							id="register-username"
							label="Kullanıcı Adı (oyun içi)"
							type="text"
							autoComplete="username"
							required
							maxLength={16}
							value={form.username}
							onChange={(e) =>
								update(
									"username",
									e.target.value.toLowerCase().replace(/\s/g, ""),
								)
							}
							error={errors.username}
							disabled={submitting || success}
						/>

						<Input
							id="register-email"
							label="E-posta"
							type="email"
							autoComplete="email"
							required
							value={form.email}
							onChange={(e) => update("email", e.target.value.toLowerCase())}
							error={errors.email}
							disabled={submitting || success}
						/>

						<PasswordInput
							id="register-password"
							label="Şifre"
							autoComplete="new-password"
							required
							minLength={6}
							value={form.password}
							onChange={(e) => update("password", e.target.value)}
							error={errors.password}
							disabled={submitting || success}
						/>

						<PasswordInput
							id="register-password-confirm"
							label="Şifre Tekrar"
							autoComplete="new-password"
							required
							value={form.passwordConfirm}
							onChange={(e) => update("passwordConfirm", e.target.value)}
							error={errors.passwordConfirm}
							disabled={submitting || success}
						/>

						<div className="mt-1">
							<Checkbox
								id="register-terms"
								label={
									<>
										<span className="font-semibold text-bone/80">KVKK</span> ve{" "}
										<span className="font-semibold text-bone/80">
											Kullanım Koşulları
										</span>
										&apos;nı okudum, kabul ediyorum.
									</>
								}
								checked={form.terms}
								onChange={(e) => update("terms", e.target.checked)}
								disabled={submitting || success}
							/>
							{errors.terms && (
								<span className="text-xs text-blood font-medium mt-1.5 block">
									{errors.terms}
								</span>
							)}
						</div>

						{errors.general && (
							<div className="px-4 py-3 border border-blood/40 bg-blood/5 text-blood text-xs">
								⚠ {errors.general}
							</div>
						)}

						<button
							type="submit"
							disabled={submitting || success}
							className="mt-3 px-6 py-3.5 bg-blood text-bone font-semibold uppercase
							tracking-widest text-sm rounded-sm border border-blood
							hover:bg-gold hover:text-ink hover:border-gold
							active:scale-[0.98]
							disabled:opacity-60 disabled:cursor-not-allowed
							transition-all duration-200"
						>
							{success
								? "Hesap Oluşturuldu · Hoş geldin savaşçı"
								: submitting
								  ? "Hesap oluşturuluyor..."
								  : "Hesap Oluştur"}
						</button>

						<div className="text-center text-xs text-disabledGray mt-2">
							Zaten hesabın var mı?{" "}
							<button
								type="button"
								onClick={() => switchTo("login")}
								className="text-gold hover:text-goldLight font-semibold underline-offset-4 hover:underline transition-colors"
							>
								Giriş yap
							</button>
						</div>
					</form>
				</div>
			</div>
		</Modal>
	);
}
