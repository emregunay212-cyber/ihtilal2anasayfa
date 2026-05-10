"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
	FaSearch,
	FaTrash,
	FaUser,
	FaUserShield,
	FaBan,
	FaEnvelope,
	FaSync,
	FaCheckCircle,
} from "react-icons/fa";

import { AdminShell } from "@/components/AdminShell";
import type { PublicAccount } from "@/lib/accounts";

interface ListResponse {
	ok: boolean;
	accounts?: PublicAccount[];
	error?: string;
}

interface ActionResponse {
	ok: boolean;
	error?: string;
}

type StatusFilter = "all" | "OK" | "BLOCK" | "SUSPECT";

const statusMeta: Record<
	PublicAccount["status"],
	{ label: string; color: string }
> = {
	OK: {
		label: "Aktif",
		color: "text-green border-green/40 bg-green/5",
	},
	BLOCK: {
		label: "Bloklu",
		color: "text-blood border-blood/40 bg-blood/5",
	},
	SUSPECT: {
		label: "Şüpheli",
		color: "text-gold border-gold/40 bg-gold/5",
	},
};

function formatDateTime(iso: string): string {
	return new Date(iso).toLocaleString("tr-TR", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export default function AccountsAdminPage() {
	const [accounts, setAccounts] = useState<PublicAccount[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [search, setSearch] = useState("");
	const [filter, setFilter] = useState<StatusFilter>("all");

	const load = async () => {
		setLoading(true);
		setError(null);
		try {
			const res = await fetch("/api/admin/accounts", { cache: "no-store" });
			const data = (await res.json()) as ListResponse;
			if (!data.ok) {
				setError(data.error ?? "Yükleme başarısız");
				return;
			}
			setAccounts(data.accounts ?? []);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Bağlantı hatası");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const filtered = useMemo(() => {
		return accounts.filter((a) => {
			if (filter !== "all" && a.status !== filter) return false;
			if (search.trim()) {
				const q = search.toLowerCase();
				if (
					!a.login.toLowerCase().includes(q) &&
					!a.email.toLowerCase().includes(q)
				) {
					return false;
				}
			}
			return true;
		});
	}, [accounts, filter, search]);

	const counts = useMemo(
		() => ({
			all: accounts.length,
			OK: accounts.filter((a) => a.status === "OK").length,
			BLOCK: accounts.filter((a) => a.status === "BLOCK").length,
			SUSPECT: accounts.filter((a) => a.status === "SUSPECT").length,
		}),
		[accounts],
	);

	const updateStatus = async (id: number, status: PublicAccount["status"]) => {
		try {
			const res = await fetch(`/api/admin/accounts/${id}`, {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ status }),
			});
			const data = (await res.json()) as ActionResponse;
			if (!data.ok) {
				setError(data.error ?? "Güncelleme başarısız");
				return;
			}
			await load();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Bağlantı hatası");
		}
	};

	const deleteAccount = async (id: number, login: string) => {
		if (!confirm(`"${login}" hesabı KALICI silinecek. Emin misin?`)) return;
		try {
			const res = await fetch(`/api/admin/accounts/${id}`, {
				method: "DELETE",
			});
			const data = (await res.json()) as ActionResponse;
			if (!data.ok) {
				setError(data.error ?? "Silme başarısız");
				return;
			}
			await load();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Bağlantı hatası");
		}
	};

	const filters: Array<{ key: StatusFilter; label: string; count: number }> = [
		{ key: "all", label: "Tümü", count: counts.all },
		{ key: "OK", label: "Aktif", count: counts.OK },
		{ key: "BLOCK", label: "Bloklu", count: counts.BLOCK },
		{ key: "SUSPECT", label: "Şüpheli", count: counts.SUSPECT },
	];

	return (
		<AdminShell
			title="Hesap Yönetimi"
			subtitle="Kayıtlı tüm oyuncu hesapları. 15 Haziran açılışta bu hesaplar oyunda kullanılabilir olacak. MySQL adapter'a geçildiğinde bu liste doğrudan Metin2 server DB'sinden okunur."
		>
			{/* Stats strip */}
			<div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mb-8">
				{filters.map((f) => (
					<button
						key={f.key}
						type="button"
						onClick={() => setFilter(f.key)}
						className={`bg-cardBg p-5 text-center transition-all hover:bg-darkBg/50
						${
							filter === f.key
								? "border-l-2 border-gold"
								: "border-l-2 border-transparent"
						}`}
					>
						<div
							className={`font-display text-2xl font-bold ${
								filter === f.key ? "text-gold" : "text-bone"
							}`}
						>
							{f.count}
						</div>
						<div className="text-[10px] uppercase tracking-[0.25em] text-disabledGray mt-1">
							{f.label}
						</div>
					</button>
				))}
			</div>

			{/* Search + Refresh */}
			<div className="flex items-center gap-3 mb-6 flex-wrap">
				<div className="relative flex-1 min-w-[280px]">
					<FaSearch
						size={12}
						className="absolute left-4 top-1/2 -translate-y-1/2 text-disabledGray"
					/>
					<input
						type="text"
						placeholder="Kullanıcı adı veya e-posta ara..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						className="w-full bg-cardBg border border-border pl-11 pr-4 py-3 text-sm
						text-bone placeholder:text-disabledGray/60
						focus:outline-none focus:border-gold transition-colors"
					/>
				</div>
				<button
					type="button"
					onClick={load}
					disabled={loading}
					className="inline-flex items-center gap-2 px-4 py-3 border border-border
					text-disabledGray text-[10px] uppercase tracking-[0.25em] font-semibold
					hover:border-gold hover:text-gold transition-colors disabled:opacity-50"
				>
					<FaSync size={11} className={loading ? "animate-spin" : ""} />
					Yenile
				</button>
			</div>

			{error && (
				<div className="bg-blood/5 border border-blood/40 text-blood text-xs px-4 py-3 mb-6">
					⚠ {error}
				</div>
			)}

			{/* Account list */}
			<div className="bg-cardBg border border-border">
				<div className="grid grid-cols-12 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
					<span className="col-span-1">#</span>
					<span className="col-span-3">Kullanıcı</span>
					<span className="col-span-3 hidden md:block">E-posta</span>
					<span className="col-span-2 md:col-span-1 text-center">Durum</span>
					<span className="col-span-2 hidden md:block">Kayıt</span>
					<span className="col-span-3 md:col-span-2 text-right">İşlem</span>
				</div>

				{loading ? (
					<div className="p-12 text-center text-disabledGray text-sm">
						Yükleniyor...
					</div>
				) : filtered.length === 0 ? (
					<div className="p-12 text-center text-disabledGray text-sm">
						<FaUser size={24} className="mx-auto mb-3 text-disabledGray/40" />
						{accounts.length === 0
							? "Henüz kayıtlı hesap yok. /api/auth/register endpoint'ini test edebilirsin."
							: "Aradığın kriterlere uyan hesap bulunamadı."}
					</div>
				) : (
					filtered.map((a, idx) => {
						const meta = statusMeta[a.status];
						return (
							<div
								key={a.id}
								className="grid grid-cols-12 px-5 py-4 items-center border-b border-border last:border-0
								hover:bg-darkBg/40 transition-colors"
							>
								<div className="col-span-1 text-disabledGray font-display text-sm">
									{idx + 1}
								</div>
								<div className="col-span-3 min-w-0">
									<div className="text-bone text-sm font-semibold truncate">
										{a.login}
									</div>
									<div className="md:hidden text-[10px] text-disabledGray truncate">
										{a.email}
									</div>
								</div>
								<div className="hidden md:block col-span-3 text-disabledGray text-xs truncate">
									{a.email}
								</div>
								<div className="col-span-2 md:col-span-1 text-center">
									<span
										className={`inline-flex text-[9px] uppercase tracking-[0.25em] px-2 py-0.5 border ${meta.color}`}
									>
										{meta.label}
									</span>
								</div>
								<div className="hidden md:block col-span-2 text-disabledGray text-xs">
									{formatDateTime(a.createdAt)}
								</div>
								<div className="col-span-3 md:col-span-2 flex justify-end gap-1">
									{a.status === "BLOCK" ? (
										<button
											type="button"
											onClick={() => updateStatus(a.id, "OK")}
											aria-label="Aktif et"
											title="Aktif et"
											className="w-8 h-8 flex items-center justify-center border border-border text-disabledGray hover:text-green hover:border-green transition-colors"
										>
											<FaCheckCircle size={11} />
										</button>
									) : (
										<button
											type="button"
											onClick={() => updateStatus(a.id, "BLOCK")}
											aria-label="Blokla"
											title="Blokla"
											className="w-8 h-8 flex items-center justify-center border border-border text-disabledGray hover:text-blood hover:border-blood transition-colors"
										>
											<FaBan size={11} />
										</button>
									)}
									<button
										type="button"
										onClick={() => (window.location.href = `mailto:${a.email}`)}
										aria-label="E-posta gönder"
										title="E-posta gönder"
										className="w-8 h-8 flex items-center justify-center border border-border text-disabledGray hover:text-gold hover:border-gold transition-colors"
									>
										<FaEnvelope size={11} />
									</button>
									<button
										type="button"
										onClick={() => deleteAccount(a.id, a.login)}
										aria-label="Sil"
										title="Sil"
										className="w-8 h-8 flex items-center justify-center border border-border text-disabledGray hover:text-blood hover:border-blood transition-colors"
									>
										<FaTrash size={11} />
									</button>
								</div>
							</div>
						);
					})
				)}
			</div>

			<div className="mt-8 max-w-3xl mx-auto bg-cardBg border border-border p-5 text-xs text-disabledGray leading-relaxed">
				<div className="text-gold uppercase tracking-[0.25em] text-[10px] font-semibold mb-2 flex items-center gap-2">
					<FaUserShield size={11} />
					Metin2 Server Entegrasyonu
				</div>
				<p className="mb-2">
					Şu an hesaplar{" "}
					<span className="text-bone font-mono">/data/accounts.json</span>{" "}
					dosyasında saklanıyor. Server açıldığında MySQL adapter&apos;a geçmek
					için:
				</p>
				<ol className="list-decimal list-inside space-y-1 ml-2">
					<li>
						<span className="text-bone font-mono">npm install mysql2</span>
					</li>
					<li>
						<span className="text-bone">.env.local</span> dosyasına Metin2 DB
						bilgileri ekle
					</li>
					<li>
						<span className="text-bone font-mono">ACCOUNT_STORAGE=mysql</span>{" "}
						env var ayarla
					</li>
					<li>
						Mevcut hesapları SQL&apos;e import et (HOSTING.md&apos;de detaylı)
					</li>
				</ol>
			</div>
		</AdminShell>
	);
}
