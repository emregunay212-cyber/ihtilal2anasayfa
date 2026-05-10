"use client";

import React, { useState } from "react";
import {
	FaPlus,
	FaTrash,
	FaEdit,
	FaTimes,
	FaCheck,
	FaUndo,
} from "react-icons/fa";

import { AdminShell } from "@/components/AdminShell";
import { useCMS } from "@/contexts/CMSContext";
import { Input } from "@/components/Form";
import type { NewsItem } from "@/mock/news";

type Category = NewsItem["category"];
const categories: Category[] = ["Duyuru", "Açılış", "Etkinlik", "Bakım"];

interface FormState {
	title: string;
	excerpt: string;
	category: Category;
	date: string;
	url: string;
}

const emptyForm: FormState = {
	title: "",
	excerpt: "",
	category: "Duyuru",
	date: new Date().toISOString().slice(0, 10),
	url: "#",
};

export default function NewsAdminPage() {
	const { news, addNews, updateNews, deleteNews, resetNews } = useCMS();
	const [editingId, setEditingId] = useState<number | null>(null);
	const [showForm, setShowForm] = useState(false);
	const [form, setForm] = useState<FormState>(emptyForm);

	const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
		setForm((p) => ({ ...p, [key]: value }));

	const startNew = () => {
		setForm(emptyForm);
		setEditingId(null);
		setShowForm(true);
	};

	const startEdit = (item: NewsItem) => {
		setForm({
			title: item.title,
			excerpt: item.excerpt,
			category: item.category,
			date: item.date,
			url: item.url,
		});
		setEditingId(item.id);
		setShowForm(true);
	};

	const cancel = () => {
		setShowForm(false);
		setEditingId(null);
		setForm(emptyForm);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (editingId !== null) {
			updateNews(editingId, form);
		} else {
			addNews(form);
		}
		cancel();
	};

	const handleDelete = (id: number) => {
		if (confirm("Bu haberi silmek istediğinden emin misin?")) {
			deleteNews(id);
		}
	};

	const handleReset = () => {
		if (
			confirm(
				"Tüm değişiklikler silinip varsayılan haberlere dönülecek. Emin misin?",
			)
		) {
			resetNews();
		}
	};

	return (
		<AdminShell
			title="Haber Yönetimi"
			subtitle="Site ana sayfasında görünecek haber kartlarını ekle, düzenle veya sil. Değişiklikler tarayıcıda saklanır (localStorage)."
		>
			{/* Top actions */}
			<div className="flex items-center justify-between flex-wrap gap-3 mb-8">
				<div className="text-sm text-disabledGray">
					Toplam <span className="text-gold font-bold">{news.length}</span>{" "}
					haber
				</div>
				<div className="flex gap-2">
					<button
						type="button"
						onClick={handleReset}
						className="inline-flex items-center gap-2 px-4 py-2.5 border border-border
						text-disabledGray text-[11px] uppercase tracking-[0.25em] font-semibold
						hover:border-blood hover:text-blood transition-colors"
					>
						<FaUndo size={11} />
						Varsayılana Dön
					</button>
					<button
						type="button"
						onClick={startNew}
						className="inline-flex items-center gap-2 px-5 py-2.5 bg-blood text-bone
						text-[11px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood
						hover:bg-gold hover:text-ink hover:border-gold transition-all duration-200"
					>
						<FaPlus size={11} />
						Yeni Haber
					</button>
				</div>
			</div>

			{/* Form (modal-like card) */}
			{showForm && (
				<div className="bg-cardBg border border-gold/40 p-6 md:p-8 mb-8 animate-fade-in">
					<div className="flex items-center justify-between mb-6">
						<h2 className="font-display text-xl text-bone font-bold">
							{editingId !== null ? "Haberi Düzenle" : "Yeni Haber"}
						</h2>
						<button
							type="button"
							onClick={cancel}
							className="text-disabledGray hover:text-blood transition-colors p-1"
						>
							<FaTimes size={14} />
						</button>
					</div>

					<form
						onSubmit={handleSubmit}
						className="grid grid-cols-1 md:grid-cols-2 gap-5"
					>
						<div className="md:col-span-2">
							<Input
								id="news-title"
								label="Başlık"
								required
								maxLength={100}
								value={form.title}
								onChange={(e) => update("title", e.target.value)}
							/>
						</div>

						<div className="md:col-span-2 flex flex-col gap-1.5">
							<label
								htmlFor="news-excerpt"
								className="text-xs uppercase tracking-widest text-disabledGray font-semibold"
							>
								Özet
							</label>
							<textarea
								id="news-excerpt"
								required
								rows={4}
								value={form.excerpt}
								onChange={(e) => update("excerpt", e.target.value)}
								className="w-full bg-transparent text-bone border-0 border-b border-border
								px-0 py-2.5 text-sm leading-relaxed resize-y
								focus:outline-none focus:border-gold transition-colors"
							/>
						</div>

						<div className="flex flex-col gap-1.5">
							<label className="text-xs uppercase tracking-widest text-disabledGray font-semibold">
								Kategori
							</label>
							<select
								value={form.category}
								onChange={(e) => update("category", e.target.value as Category)}
								className="bg-darkBg text-bone border border-border px-3 py-2.5 text-sm
								focus:outline-none focus:border-gold transition-colors"
							>
								{categories.map((c) => (
									<option key={c} value={c}>
										{c}
									</option>
								))}
							</select>
						</div>

						<Input
							id="news-date"
							label="Tarih"
							type="date"
							required
							value={form.date}
							onChange={(e) => update("date", e.target.value)}
						/>

						<div className="md:col-span-2">
							<Input
								id="news-url"
								label="Bağlantı (URL)"
								type="text"
								value={form.url}
								onChange={(e) => update("url", e.target.value)}
							/>
						</div>

						<div className="md:col-span-2 flex justify-end gap-2 mt-3">
							<button
								type="button"
								onClick={cancel}
								className="px-5 py-2.5 border border-border text-disabledGray
								text-[11px] uppercase tracking-[0.25em] font-semibold
								hover:border-bone hover:text-bone transition-colors"
							>
								İptal
							</button>
							<button
								type="submit"
								className="inline-flex items-center gap-2 px-6 py-2.5 bg-blood text-bone
								text-[11px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood
								hover:bg-gold hover:text-ink hover:border-gold transition-all"
							>
								<FaCheck size={11} />
								{editingId !== null ? "Güncelle" : "Yayınla"}
							</button>
						</div>
					</form>
				</div>
			)}

			{/* List */}
			<div className="bg-cardBg border border-border">
				<div className="grid grid-cols-12 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
					<span className="col-span-6 md:col-span-5">Başlık</span>
					<span className="col-span-3 md:col-span-2">Kategori</span>
					<span className="hidden md:block col-span-2">Tarih</span>
					<span className="col-span-3 md:col-span-3 text-right">İşlemler</span>
				</div>
				{news.length === 0 ? (
					<div className="p-12 text-center text-disabledGray text-sm">
						Henüz haber yok. Yeni haber ekle.
					</div>
				) : (
					news.map((item) => (
						<div
							key={item.id}
							className="grid grid-cols-12 px-5 py-4 items-center border-b border-border last:border-0
							hover:bg-darkBg/40 transition-colors"
						>
							<div className="col-span-6 md:col-span-5">
								<div className="text-bone text-sm font-semibold truncate">
									{item.title}
								</div>
								<div className="text-disabledGray text-xs mt-0.5 line-clamp-1">
									{item.excerpt}
								</div>
							</div>
							<div className="col-span-3 md:col-span-2">
								<span className="text-[10px] uppercase tracking-[0.25em] px-2 py-1 border border-gold/40 text-gold bg-gold/5">
									{item.category}
								</span>
							</div>
							<div className="hidden md:block col-span-2 text-disabledGray text-xs">
								{new Date(item.date).toLocaleDateString("tr-TR")}
							</div>
							<div className="col-span-3 md:col-span-3 flex justify-end gap-1.5">
								<button
									type="button"
									onClick={() => startEdit(item)}
									aria-label="Düzenle"
									className="w-8 h-8 flex items-center justify-center border border-border
									text-disabledGray hover:text-gold hover:border-gold transition-colors"
								>
									<FaEdit size={11} />
								</button>
								<button
									type="button"
									onClick={() => handleDelete(item.id)}
									aria-label="Sil"
									className="w-8 h-8 flex items-center justify-center border border-border
									text-disabledGray hover:text-blood hover:border-blood transition-colors"
								>
									<FaTrash size={11} />
								</button>
							</div>
						</div>
					))
				)}
			</div>
		</AdminShell>
	);
}
