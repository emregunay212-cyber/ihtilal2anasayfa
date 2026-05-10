"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

import { Modal } from "@/components/Modal";
import { Input, PasswordInput, Checkbox } from "@/components/Form";
import { useAuthModal } from "@/contexts/AuthModalContext";
import { useUserAuth } from "@/contexts/UserAuthContext";
import { AuthSidePanel } from "./AuthSidePanel";

interface LoginResponse {
	ok: boolean;
	error?: string;
	account?: { login: string };
}

export function LoginModal() {
	const router = useRouter();
	const { state, close, switchTo } = useAuthModal();
	const { setSession } = useUserAuth();
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [remember, setRemember] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const isOpen = state === "login";

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		setSubmitting(true);
		try {
			const res = await fetch("/api/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ login: username, password }),
			});
			const data = (await res.json()) as LoginResponse;
			if (!data.ok) {
				setError(data.error ?? "Giriş başarısız");
				setSubmitting(false);
				return;
			}
			// Save session via UserAuthContext (handles localStorage/sessionStorage)
			const loginName = data.account?.login ?? username;
			setSession(loginName, remember);
			setSubmitting(false);
			setSuccess(true);
			setTimeout(() => {
				setSuccess(false);
				close();
				router.push("/panel");
			}, 800);
		} catch (err) {
			setSubmitting(false);
			setError(err instanceof Error ? err.message : "Bağlantı hatası");
		}
	};

	if (!isOpen) return null;

	return (
		<Modal isOpen={isOpen} onClose={close} ariaLabel="Giriş Yap">
			<AuthSidePanel
				title="Tekrar hoş geldin"
				subtitle="Hesabına eriş, açılış için hazır ol. Giriş sonrası hesap paneline yönlendirilirsin."
			/>

			<div className="flex-1 flex flex-col justify-center p-6 md:p-10 overflow-y-auto">
				<div className="max-w-sm mx-auto w-full">
					<div className="mb-8">
						<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
							Hesabına Eriş
						</div>
						<h3 className="font-display text-3xl text-bone font-bold">
							Giriş Yap
						</h3>
					</div>

					<form onSubmit={handleSubmit} className="flex flex-col gap-5">
						<Input
							id="login-username"
							label="Kullanıcı Adı"
							type="text"
							autoComplete="username"
							required
							value={username}
							onChange={(e) =>
								setUsername(e.target.value.toLowerCase().replace(/\s/g, ""))
							}
							disabled={submitting || success}
						/>

						<PasswordInput
							id="login-password"
							label="Şifre"
							autoComplete="current-password"
							required
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							disabled={submitting || success}
						/>

						<div className="flex items-center justify-between gap-3 mt-1">
							<Checkbox
								id="login-remember"
								label="Beni hatırla"
								checked={remember}
								onChange={(e) => setRemember(e.target.checked)}
								disabled={submitting || success}
							/>
							<a
								href="#"
								className="text-xs text-gold/80 hover:text-goldLight transition-colors"
							>
								Şifremi unuttum
							</a>
						</div>

						{error && (
							<div className="px-4 py-3 border border-blood/40 bg-blood/5 text-blood text-xs">
								⚠ {error}
							</div>
						)}

						<button
							type="submit"
							disabled={submitting || success}
							className="mt-2 px-6 py-3.5 bg-blood text-bone font-semibold uppercase
							tracking-widest text-sm rounded-sm border border-blood
							hover:bg-gold hover:text-ink hover:border-gold
							active:scale-[0.98]
							disabled:opacity-60 disabled:cursor-not-allowed
							transition-all duration-200"
						>
							{success
								? "Hoş geldin · Yönlendiriliyor..."
								: submitting
								  ? "Giriş yapılıyor..."
								  : "Giriş Yap"}
						</button>

						<div className="text-center text-xs text-disabledGray mt-3">
							Hesabın yok mu?{" "}
							<button
								type="button"
								onClick={() => switchTo("register")}
								className="text-gold hover:text-goldLight font-semibold underline-offset-4 hover:underline transition-colors"
							>
								Kayıt ol
							</button>
						</div>
					</form>
				</div>
			</div>
		</Modal>
	);
}
