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
import type { EventItem } from "@/mock/events";

const days: EventItem["day"][] = [
	"Pazartesi",
	"Salı",
	"Çarşamba",
	"Perşembe",
	"Cuma",
	"Cumartesi",
	"Pazar",
];

const types: EventItem["type"][] = ["PvP", "Boss", "Toplu", "Lonca"];

const emptyForm: EventItem = {
	day: "Pazartesi",
	time: "20:00",
	name: "",
	type: "PvP",
};

export default function EventsAdminPage() {
	const { events, addEvent, updateEvent, deleteEvent, resetEvents } = useCMS();
	const [showForm, setShowForm] = useState(false);
	const [editingIndex, setEditingIndex] = useState<number | null>(null);
	const [form, setForm] = useState<EventItem>(emptyForm);

	const update = <K extends keyof EventItem>(key: K, value: EventItem[K]) =>
		setForm((p) => ({ ...p, [key]: value }));

	const startNew = () => {
		setForm(emptyForm);
		setEditingIndex(null);
		setShowForm(true);
	};

	const startEdit = (idx: number) => {
		setForm(events[idx]);
		setEditingIndex(idx);
		setShowForm(true);
	};

	const cancel = () => {
		setShowForm(false);
		setEditingIndex(null);
		setForm(emptyForm);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (editingIndex !== null) {
			updateEvent(editingIndex, form);
		} else {
			addEvent(form);
		}
		cancel();
	};

	const handleDelete = (idx: number) => {
		if (confirm("Bu etkinlik silinsin mi?")) {
			deleteEvent(idx);
		}
	};

	const handleReset = () => {
		if (confirm("Etkinlikler varsayılana dönsün mü?")) {
			resetEvents();
		}
	};

	return (
		<AdminShell
			title="Etkinlik Takvimi"
			subtitle="Haftalık etkinlikleri ekle, düzenle veya sil. Ana sayfadaki Etkinlik Takvimi bu listeden okur."
		>
			<div className="flex items-center justify-between flex-wrap gap-3 mb-8">
				<div className="text-sm text-disabledGray">
					Toplam <span className="text-gold font-bold">{events.length}</span>{" "}
					etkinlik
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
						Yeni Etkinlik
					</button>
				</div>
			</div>

			{showForm && (
				<div className="bg-cardBg border border-gold/40 p-6 md:p-8 mb-8 animate-fade-in">
					<div className="flex items-center justify-between mb-6">
						<h2 className="font-display text-xl text-bone font-bold">
							{editingIndex !== null ? "Etkinlik Düzenle" : "Yeni Etkinlik"}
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
						<div className="flex flex-col gap-1.5">
							<label className="text-xs uppercase tracking-widest text-disabledGray font-semibold">
								Gün
							</label>
							<select
								value={form.day}
								onChange={(e) =>
									update("day", e.target.value as EventItem["day"])
								}
								className="bg-darkBg text-bone border border-border px-3 py-2.5 text-sm
								focus:outline-none focus:border-gold transition-colors"
							>
								{days.map((d) => (
									<option key={d} value={d}>
										{d}
									</option>
								))}
							</select>
						</div>

						<Input
							id="event-time"
							label="Saat (HH:MM)"
							type="time"
							required
							value={form.time}
							onChange={(e) => update("time", e.target.value)}
						/>

						<div className="md:col-span-2">
							<Input
								id="event-name"
								label="Etkinlik Adı"
								required
								value={form.name}
								onChange={(e) => update("name", e.target.value)}
							/>
						</div>

						<div className="flex flex-col gap-1.5">
							<label className="text-xs uppercase tracking-widest text-disabledGray font-semibold">
								Tip
							</label>
							<select
								value={form.type}
								onChange={(e) =>
									update("type", e.target.value as EventItem["type"])
								}
								className="bg-darkBg text-bone border border-border px-3 py-2.5 text-sm
								focus:outline-none focus:border-gold transition-colors"
							>
								{types.map((t) => (
									<option key={t} value={t}>
										{t}
									</option>
								))}
							</select>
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
								{editingIndex !== null ? "Güncelle" : "Kaydet"}
							</button>
						</div>
					</form>
				</div>
			)}

			<div className="bg-cardBg border border-border">
				<div className="grid grid-cols-12 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
					<span className="col-span-3 md:col-span-2">Gün</span>
					<span className="col-span-2">Saat</span>
					<span className="col-span-4 md:col-span-5">Etkinlik</span>
					<span className="hidden md:block col-span-1">Tip</span>
					<span className="col-span-3 md:col-span-2 text-right">İşlem</span>
				</div>
				{events.length === 0 ? (
					<div className="p-12 text-center text-disabledGray text-sm">
						Henüz etkinlik yok.
					</div>
				) : (
					events.map((event, idx) => (
						<div
							key={idx}
							className="grid grid-cols-12 px-5 py-4 items-center border-b border-border last:border-0
							hover:bg-darkBg/40 transition-colors"
						>
							<div className="col-span-3 md:col-span-2 text-[10px] uppercase tracking-[0.2em] text-gold">
								{event.day}
							</div>
							<div className="col-span-2 font-display text-bone font-bold">
								{event.time}
							</div>
							<div className="col-span-4 md:col-span-5 text-bone text-sm">
								{event.name}
							</div>
							<div className="hidden md:block col-span-1 text-disabledGray text-xs uppercase tracking-widest">
								{event.type}
							</div>
							<div className="col-span-3 md:col-span-2 flex justify-end gap-1.5">
								<button
									type="button"
									onClick={() => startEdit(idx)}
									aria-label="Düzenle"
									className="w-8 h-8 flex items-center justify-center border border-border
									text-disabledGray hover:text-gold hover:border-gold transition-colors"
								>
									<FaEdit size={11} />
								</button>
								<button
									type="button"
									onClick={() => handleDelete(idx)}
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
