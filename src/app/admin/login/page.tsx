"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaLock } from "react-icons/fa";

import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { Input, PasswordInput } from "@/components/Form";
import logoImg from "../../../../public/assets/logo.png";

export default function AdminLoginPage() {
	const { session, isReady, login } = useAdminAuth();
	const router = useRouter();
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);

	// If already logged in, redirect to admin
	useEffect(() => {
		if (isReady && session) {
			router.replace("/admin");
		}
	}, [isReady, session, router]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		setSubmitting(true);
		const ok = await login(username, password);
		setSubmitting(false);
		if (ok) {
			router.replace("/admin");
		} else {
			setError("Kullanıcı adı veya şifre hatalı");
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center p-4 bg-darkBg">
			<div className="w-full max-w-md">
				{/* Logo */}
				<div className="flex flex-col items-center mb-10">
					<Image
						src={logoImg}
						alt="İhtilal2"
						width={72}
						height={72}
						priority
						className="h-16 w-auto mb-4"
					/>
					<div className="font-display text-2xl font-bold tracking-wider">
						<span className="text-blood">İHTİLAL</span>
						<span className="text-bone ml-1">II</span>
					</div>
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold/80 mt-1">
						Admin Panel
					</div>
				</div>

				{/* Card */}
				<div className="bg-cardBg border border-border p-8 md:p-10">
					<div className="mb-8 text-center">
						<div className="inline-flex w-12 h-12 items-center justify-center bg-darkBg border border-gold/40 text-gold mb-4">
							<FaLock size={16} />
						</div>
						<h1 className="font-display text-2xl text-bone font-bold">
							Yönetici Girişi
						</h1>
						<p className="text-disabledGray text-xs mt-2">
							Sadece yetkili personel
						</p>
					</div>

					<form onSubmit={handleSubmit} className="flex flex-col gap-5">
						<Input
							id="admin-username"
							label="Kullanıcı Adı"
							type="text"
							autoComplete="username"
							required
							value={username}
							onChange={(e) => setUsername(e.target.value)}
							disabled={submitting}
						/>
						<PasswordInput
							id="admin-password"
							label="Şifre"
							autoComplete="current-password"
							required
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							disabled={submitting}
						/>

						{error && (
							<div className="px-4 py-3 border border-blood/40 bg-blood/5 text-blood text-xs flex items-start gap-2">
								<span className="mt-0.5">⚠</span>
								<span>{error}</span>
							</div>
						)}

						<button
							type="submit"
							disabled={submitting}
							className="mt-3 px-6 py-3.5 bg-blood text-bone font-semibold uppercase
							tracking-widest text-sm rounded-sm border border-blood
							hover:bg-gold hover:text-ink hover:border-gold
							active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed
							transition-all duration-200"
						>
							{submitting ? "Doğrulanıyor..." : "Giriş Yap"}
						</button>
					</form>
				</div>

				<p className="text-center text-[10px] text-disabledGray mt-6 tracking-wide">
					Bu mock yetkilendirmedir. Demo kimlik:{" "}
					<span className="text-gold font-mono">admin</span> /{" "}
					<span className="text-gold font-mono">ihtilal2</span>
				</p>
			</div>
		</div>
	);
}
