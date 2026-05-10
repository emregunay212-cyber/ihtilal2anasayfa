"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
	FaUpload,
	FaTrash,
	FaImage,
	FaVideo,
	FaCopy,
	FaExternalLinkAlt,
	FaCheck,
	FaLink,
} from "react-icons/fa";

import { AdminShell } from "@/components/AdminShell";
import { useCMS, type MediaPlacement } from "@/contexts/CMSContext";
import { Input } from "@/components/Form";

interface UploadResult {
	ok: boolean;
	url?: string;
	name?: string;
	size?: number;
	type?: "image" | "video";
	error?: string;
}

function formatBytes(bytes: number): string {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

type Filter = "all" | "image" | "video";

export default function MediaAdminPage() {
	const { media, addMedia, deleteMedia, updateMediaPlacement } = useCMS();

	const placementOptions: ReadonlyArray<{
		value: MediaPlacement;
		label: string;
		hint: string;
	}> = [
		{ value: "none", label: "Gösterme", hint: "Sadece kütüphanede saklanır" },
		{
			value: "intro",
			label: "Tanıtım Videosu",
			hint: "Ana sayfada tanıtım bölümünde gösterilir (TEK)",
		},
		{
			value: "gallery",
			label: "Galeride",
			hint: "Ana sayfa video galerisinde gösterilir",
		},
		{
			value: "hero",
			label: "Hero Arkaplanı",
			hint: "Ana sayfa hero section'da arkaplan olarak (TEK)",
		},
	];
	const imageInputRef = useRef<HTMLInputElement>(null);
	const videoInputRef = useRef<HTMLInputElement>(null);

	const [uploadError, setUploadError] = useState<string | null>(null);
	const [uploading, setUploading] = useState(false);
	const [progress, setProgress] = useState<{
		current: number;
		total: number;
	} | null>(null);
	const [copiedId, setCopiedId] = useState<string | null>(null);

	const [embedUrl, setEmbedUrl] = useState("");
	const [embedTitle, setEmbedTitle] = useState("");

	const [activeFilter, setActiveFilter] = useState<Filter>("all");

	const filtered =
		activeFilter === "all"
			? media
			: media.filter((m) => m.type === activeFilter);

	const uploadFile = async (file: File): Promise<UploadResult> => {
		const fd = new FormData();
		fd.append("file", file);
		const res = await fetch("/api/upload", { method: "POST", body: fd });
		const data = (await res.json()) as UploadResult;
		return data;
	};

	const handleFiles = async (files: FileList | null) => {
		if (!files || files.length === 0) return;
		setUploadError(null);
		setUploading(true);
		setProgress({ current: 0, total: files.length });

		try {
			let i = 0;
			for (const file of Array.from(files)) {
				i++;
				setProgress({ current: i, total: files.length });
				const result = await uploadFile(file);
				if (!result.ok || !result.url || !result.type) {
					setUploadError(
						`${file.name}: ${result.error ?? "Yükleme başarısız"}`,
					);
					continue;
				}
				addMedia({
					type: result.type,
					name: result.name ?? file.name,
					url: result.url,
					size: result.size,
				});
			}
		} catch (err) {
			setUploadError(
				err instanceof Error ? err.message : "Bilinmeyen yükleme hatası",
			);
		} finally {
			setUploading(false);
			setProgress(null);
			if (imageInputRef.current) imageInputRef.current.value = "";
			if (videoInputRef.current) videoInputRef.current.value = "";
		}
	};

	const handleEmbedAdd = (e: React.FormEvent) => {
		e.preventDefault();
		if (!embedUrl.trim() || !embedTitle.trim()) return;
		addMedia({
			type: "video",
			name: embedTitle.trim(),
			url: embedUrl.trim(),
		});
		setEmbedUrl("");
		setEmbedTitle("");
	};

	const handleDelete = (id: string, name: string) => {
		if (confirm(`"${name}" silinsin mi?`)) {
			deleteMedia(id);
		}
	};

	const copyUrl = async (id: string, url: string) => {
		try {
			const fullUrl = url.startsWith("http")
				? url
				: window.location.origin + url;
			await navigator.clipboard.writeText(fullUrl);
			setCopiedId(id);
			setTimeout(() => setCopiedId(null), 1500);
		} catch {
			setUploadError("Kopyalanamadı");
		}
	};

	const isLocalAsset = (url: string) => url.startsWith("/");

	return (
		<AdminShell
			title="Medya Yönetimi"
			subtitle="Resim ve video dosyalarını sunucuya yükle (gerçek dosya, /public/uploads/ altında saklanır). YouTube/Vimeo gibi dış videolar için URL bağlantısı da ekleyebilirsin."
		>
			{/* Upload sections */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
				{/* Image upload */}
				<section className="bg-cardBg border border-border p-6">
					<div className="flex items-center gap-3 mb-5">
						<FaImage className="text-gold" size={16} />
						<h2 className="font-display text-bone text-base font-bold">
							Resim Yükle
						</h2>
					</div>

					<input
						ref={imageInputRef}
						type="file"
						accept="image/jpeg,image/png,image/webp,image/gif"
						multiple
						onChange={(e) => handleFiles(e.target.files)}
						className="hidden"
						disabled={uploading}
					/>
					<button
						type="button"
						onClick={() => imageInputRef.current?.click()}
						disabled={uploading}
						className="w-full border-2 border-dashed border-border hover:border-gold p-8
						flex flex-col items-center gap-3 text-center transition-colors
						disabled:opacity-60 disabled:cursor-not-allowed"
					>
						<FaUpload size={24} className="text-gold/70" />
						<div>
							<div className="text-bone font-semibold text-sm">
								{uploading ? "Yükleniyor..." : "Resim seç"}
							</div>
							<div className="text-disabledGray text-[10px] mt-1">
								JPG/PNG/WebP/GIF · max 5 MB
							</div>
						</div>
					</button>
				</section>

				{/* Video file upload */}
				<section className="bg-cardBg border border-border p-6">
					<div className="flex items-center gap-3 mb-5">
						<FaVideo className="text-gold" size={16} />
						<h2 className="font-display text-bone text-base font-bold">
							Video Dosyası Yükle
						</h2>
					</div>

					<input
						ref={videoInputRef}
						type="file"
						accept="video/mp4,video/webm,video/quicktime,video/x-matroska"
						onChange={(e) => handleFiles(e.target.files)}
						className="hidden"
						disabled={uploading}
					/>
					<button
						type="button"
						onClick={() => videoInputRef.current?.click()}
						disabled={uploading}
						className="w-full border-2 border-dashed border-border hover:border-gold p-8
						flex flex-col items-center gap-3 text-center transition-colors
						disabled:opacity-60 disabled:cursor-not-allowed"
					>
						<FaUpload size={24} className="text-gold/70" />
						<div>
							<div className="text-bone font-semibold text-sm">
								{uploading ? "Yükleniyor..." : "Video seç"}
							</div>
							<div className="text-disabledGray text-[10px] mt-1">
								MP4/WebM/MOV/MKV · max 50 MB
							</div>
						</div>
					</button>
				</section>

				{/* Video embed */}
				<section className="bg-cardBg border border-border p-6">
					<div className="flex items-center gap-3 mb-5">
						<FaLink className="text-gold" size={14} />
						<h2 className="font-display text-bone text-base font-bold">
							Embed (YouTube / Vimeo)
						</h2>
					</div>

					<form onSubmit={handleEmbedAdd} className="flex flex-col gap-3">
						<Input
							id="embed-title"
							label="Başlık"
							required
							value={embedTitle}
							onChange={(e) => setEmbedTitle(e.target.value)}
						/>
						<Input
							id="embed-url"
							label="URL"
							type="url"
							required
							placeholder="https://youtube.com/watch?v=..."
							value={embedUrl}
							onChange={(e) => setEmbedUrl(e.target.value)}
						/>
						<button
							type="submit"
							className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5
							bg-blood text-bone text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm
							border border-blood hover:bg-gold hover:text-ink hover:border-gold
							transition-all duration-200"
						>
							<FaUpload size={10} />
							Ekle
						</button>
					</form>
				</section>
			</div>

			{/* Status */}
			{progress && (
				<div className="bg-cardBg border border-gold/40 px-4 py-3 mb-6 text-xs text-bone">
					Yükleniyor: {progress.current} / {progress.total}
					<div className="mt-2 h-1 bg-darkBg overflow-hidden">
						<div
							className="h-full bg-gold transition-all"
							style={{ width: `${(progress.current / progress.total) * 100}%` }}
						/>
					</div>
				</div>
			)}

			{uploadError && (
				<div className="bg-blood/5 border border-blood/40 text-blood text-xs px-4 py-3 mb-6">
					⚠ {uploadError}
				</div>
			)}

			{/* Library */}
			<section className="bg-cardBg border border-border">
				<div className="flex items-center justify-between flex-wrap gap-3 px-5 py-4 border-b border-border">
					<h2 className="font-display text-bone text-lg font-bold">
						Kütüphane{" "}
						<span className="text-disabledGray text-sm font-normal">
							({media.length})
						</span>
					</h2>
					<div className="flex gap-1">
						{[
							{ key: "all" as Filter, label: "Tümü" },
							{ key: "image" as Filter, label: "Resim" },
							{ key: "video" as Filter, label: "Video" },
						].map((f) => (
							<button
								key={f.key}
								type="button"
								onClick={() => setActiveFilter(f.key)}
								className={`text-[10px] uppercase tracking-[0.25em] px-3 py-1.5 border transition-colors
								${
									activeFilter === f.key
										? "border-gold bg-gold/10 text-gold"
										: "border-border text-disabledGray hover:text-bone hover:border-gold/40"
								}`}
							>
								{f.label}
							</button>
						))}
					</div>
				</div>

				{filtered.length === 0 ? (
					<div className="p-16 text-center">
						<FaImage size={32} className="text-disabledGray/50 mx-auto mb-3" />
						<p className="text-disabledGray text-sm">
							Henüz medya yok. Yukarıdan yükle.
						</p>
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
						{filtered.map((m) => {
							const local = isLocalAsset(m.url);
							return (
								<article key={m.id} className="bg-cardBg flex flex-col group">
									<div className="relative aspect-video bg-darkBg overflow-hidden border-b border-border">
										{m.type === "image" ? (
											<Image
												src={m.url}
												alt={m.name}
												width={400}
												height={225}
												className="w-full h-full object-cover"
												unoptimized={!local}
											/>
										) : local ? (
											// Self-hosted video — preview with HTML5 video tag
											<video
												src={m.url}
												className="w-full h-full object-cover"
												controls
												preload="metadata"
											/>
										) : (
											// External embed — show placeholder
											<div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-disabledGray">
												<FaVideo size={28} className="text-gold/70" />
												<span className="text-[10px] uppercase tracking-[0.25em]">
													Embed URL
												</span>
											</div>
										)}
										<span className="absolute top-2 left-2 text-[9px] uppercase tracking-[0.25em] px-2 py-0.5 bg-ink/80 border border-border text-gold">
											{m.type === "image" ? "Resim" : local ? "Video" : "Embed"}
										</span>
										{m.placement && m.placement !== "none" && (
											<span className="absolute top-2 right-2 text-[9px] uppercase tracking-[0.25em] px-2 py-0.5 bg-gold text-ink font-bold">
												{m.placement === "intro"
													? "★ Tanıtım"
													: m.placement === "hero"
													  ? "Hero"
													  : "Galeri"}
											</span>
										)}
									</div>

									<div className="p-4 flex-1 flex flex-col gap-3">
										<div className="min-w-0">
											<div className="text-bone text-sm font-semibold truncate">
												{m.name}
											</div>
											<div className="text-disabledGray text-[10px] mt-1 flex items-center gap-2 flex-wrap">
												<span>
													{new Date(m.uploadedAt).toLocaleDateString("tr-TR")}
												</span>
												{m.size && (
													<>
														<span>·</span>
														<span>{formatBytes(m.size)}</span>
													</>
												)}
												{!local && (
													<>
														<span>·</span>
														<span className="text-gold/80">embed</span>
													</>
												)}
											</div>
										</div>

										{/* Placement selector */}
										<div className="flex flex-col gap-1.5 mt-auto">
											<label
												htmlFor={`placement-${m.id}`}
												className="text-[9px] uppercase tracking-[0.25em] text-gold/80 font-semibold"
											>
												Görünüm Yeri
											</label>
											<select
												id={`placement-${m.id}`}
												value={m.placement ?? "none"}
												onChange={(e) =>
													updateMediaPlacement(
														m.id,
														e.target.value as MediaPlacement,
													)
												}
												className="w-full bg-darkBg border border-border px-2 py-2 text-xs
												text-bone focus:outline-none focus:border-gold transition-colors"
											>
												{placementOptions.map((opt) => (
													<option key={opt.value} value={opt.value}>
														{opt.label}
													</option>
												))}
											</select>
											{m.placement && m.placement !== "none" && (
												<div className="text-[9px] text-disabledGray leading-snug px-1">
													{
														placementOptions.find(
															(opt) => opt.value === m.placement,
														)?.hint
													}
												</div>
											)}
										</div>

										<div className="flex gap-1.5">
											<button
												type="button"
												onClick={() => copyUrl(m.id, m.url)}
												title="URL kopyala"
												className="flex-1 inline-flex items-center justify-center gap-1.5
												py-2 border border-border text-[10px] uppercase tracking-[0.2em]
												text-disabledGray hover:text-gold hover:border-gold transition-colors"
											>
												{copiedId === m.id ? (
													<>
														<FaCheck size={9} />
														Kopyalandı
													</>
												) : (
													<>
														<FaCopy size={9} />
														URL
													</>
												)}
											</button>
											<a
												href={m.url}
												target="_blank"
												rel="noreferrer"
												title="Yeni sekmede aç"
												className="w-9 flex items-center justify-center border border-border
												text-disabledGray hover:text-gold hover:border-gold transition-colors"
											>
												<FaExternalLinkAlt size={10} />
											</a>
											<button
												type="button"
												onClick={() => handleDelete(m.id, m.name)}
												title="Sil"
												className="w-9 flex items-center justify-center border border-border
												text-disabledGray hover:text-blood hover:border-blood transition-colors"
											>
												<FaTrash size={10} />
											</button>
										</div>
									</div>
								</article>
							);
						})}
					</div>
				)}
			</section>

			<div className="mt-8 max-w-3xl mx-auto bg-cardBg border border-border p-5 text-xs text-disabledGray leading-relaxed">
				<div className="text-gold uppercase tracking-[0.25em] text-[10px] font-semibold mb-2">
					Hosting Notu
				</div>
				<p className="mb-2">
					Yükleme şu anda{" "}
					<span className="text-bone font-semibold">/public/uploads/</span>{" "}
					klasörüne dosya yazar. Bu yöntem{" "}
					<span className="text-bone">localhost</span> ve self-hosted (VPS)
					ortamlarda çalışır.
				</p>
				<p>
					Vercel/serverless&apos;de production için
					<span className="text-bone"> Vercel Blob</span>,
					<span className="text-bone"> Firebase Storage</span> veya
					<span className="text-bone"> Cloudinary</span> entegre etmek gerekir.
					Detaylar için <span className="text-gold font-mono">HOSTING.md</span>{" "}
					dosyasına bak.
				</p>
			</div>
		</AdminShell>
	);
}
