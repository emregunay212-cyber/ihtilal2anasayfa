"use client";

import React, { useState } from "react";
import {
	FaPlus,
	FaTrash,
	FaEdit,
	FaCheck,
	FaUndo,
	FaUser,
	FaShieldAlt,
} from "react-icons/fa";

import { AdminShell } from "@/components/AdminShell";
import { useCMS, type PlayerItem } from "@/contexts/CMSContext";
import { Input } from "@/components/Form";
import type { GuildItem } from "@/mock/guilds";

// ─── Players section ───────────────────────────
const emptyPlayer: PlayerItem = {
	rank: 0,
	name: "",
	guild: "",
	level: 1,
	pvpKills: 0,
	playtimeHours: 0,
};

function PlayersSection() {
	const { players, addPlayer, updatePlayer, deletePlayer, resetPlayers } =
		useCMS();
	const [showForm, setShowForm] = useState(false);
	const [editingIndex, setEditingIndex] = useState<number | null>(null);
	const [form, setForm] = useState<PlayerItem>(emptyPlayer);

	const update = <K extends keyof PlayerItem>(key: K, value: PlayerItem[K]) =>
		setForm((p) => ({ ...p, [key]: value }));

	const startNew = () => {
		setForm({ ...emptyPlayer, rank: players.length + 1 });
		setEditingIndex(null);
		setShowForm(true);
	};
	const startEdit = (idx: number) => {
		setForm(players[idx]);
		setEditingIndex(idx);
		setShowForm(true);
	};
	const cancel = () => {
		setShowForm(false);
		setEditingIndex(null);
		setForm(emptyPlayer);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (editingIndex !== null) updatePlayer(editingIndex, form);
		else addPlayer(form);
		cancel();
	};

	return (
		<section className="mb-10">
			<div className="flex items-center justify-between mb-5 flex-wrap gap-3">
				<h2 className="font-display text-bone text-xl font-bold flex items-center gap-2">
					<FaUser className="text-gold" size={14} />
					Oyuncular ({players.length})
				</h2>
				<div className="flex gap-2">
					<button
						type="button"
						onClick={() => {
							if (confirm("Oyuncular varsayılana dönsün mü?")) resetPlayers();
						}}
						className="inline-flex items-center gap-2 px-3 py-2 border border-border
						text-disabledGray text-[10px] uppercase tracking-[0.25em] font-semibold
						hover:border-blood hover:text-blood transition-colors"
					>
						<FaUndo size={10} />
						Sıfırla
					</button>
					<button
						type="button"
						onClick={startNew}
						className="inline-flex items-center gap-2 px-4 py-2 bg-blood text-bone
						text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood
						hover:bg-gold hover:text-ink hover:border-gold transition-all"
					>
						<FaPlus size={10} />
						Yeni Oyuncu
					</button>
				</div>
			</div>

			{showForm && (
				<form
					onSubmit={handleSubmit}
					className="bg-cardBg border border-gold/40 p-6 mb-5 grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in"
				>
					<Input
						id="player-name"
						label="Karakter Adı"
						required
						value={form.name}
						onChange={(e) => update("name", e.target.value)}
					/>
					<Input
						id="player-guild"
						label="Lonca"
						value={form.guild}
						onChange={(e) => update("guild", e.target.value)}
					/>
					<Input
						id="player-level"
						label="Level"
						type="number"
						min={1}
						max={105}
						required
						value={form.level}
						onChange={(e) => update("level", parseInt(e.target.value || "1"))}
					/>
					<Input
						id="player-pvp"
						label="PvP Kıyım"
						type="number"
						min={0}
						required
						value={form.pvpKills}
						onChange={(e) =>
							update("pvpKills", parseInt(e.target.value || "0"))
						}
					/>
					<Input
						id="player-playtime"
						label="Oyun Süresi (saat)"
						type="number"
						min={0}
						required
						value={form.playtimeHours}
						onChange={(e) =>
							update("playtimeHours", parseInt(e.target.value || "0"))
						}
					/>
					<div className="md:col-span-3 flex justify-end gap-2 mt-2">
						<button
							type="button"
							onClick={cancel}
							className="px-4 py-2 border border-border text-disabledGray text-[10px] uppercase tracking-[0.25em] font-semibold hover:border-bone hover:text-bone transition-colors"
						>
							İptal
						</button>
						<button
							type="submit"
							className="inline-flex items-center gap-2 px-5 py-2 bg-blood text-bone text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood hover:bg-gold hover:text-ink hover:border-gold transition-all"
						>
							<FaCheck size={10} />
							{editingIndex !== null ? "Güncelle" : "Kaydet"}
						</button>
					</div>
				</form>
			)}

			<div className="bg-cardBg border border-border">
				<div className="grid grid-cols-12 px-4 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
					<span className="col-span-3 md:col-span-3">Karakter</span>
					<span className="col-span-3 md:col-span-2 hidden md:block">
						Lonca
					</span>
					<span className="col-span-2 md:col-span-1 text-center">Lvl</span>
					<span className="col-span-2 md:col-span-2 text-right">PvP</span>
					<span className="col-span-2 hidden md:block text-right">Saat</span>
					<span className="col-span-3 md:col-span-2 text-right">İşlem</span>
				</div>
				{players.length === 0 ? (
					<div className="p-10 text-center text-disabledGray text-sm">
						Henüz oyuncu yok.
					</div>
				) : (
					players.map((p, idx) => (
						<div
							key={`${p.name}-${idx}`}
							className="grid grid-cols-12 px-4 py-3 items-center border-b border-border last:border-0
							hover:bg-darkBg/40 transition-colors"
						>
							<div className="col-span-3 md:col-span-3 text-bone text-sm font-semibold truncate">
								{p.name}
							</div>
							<div className="hidden md:block col-span-2 text-disabledGray text-xs">
								{p.guild || "—"}
							</div>
							<div className="col-span-2 md:col-span-1 text-center text-bone text-sm">
								{p.level}
							</div>
							<div className="col-span-2 md:col-span-2 text-right text-blood font-bold">
								{p.pvpKills.toLocaleString("tr-TR")}
							</div>
							<div className="hidden md:block col-span-2 text-right text-gold text-xs">
								{p.playtimeHours.toLocaleString("tr-TR")}s
							</div>
							<div className="col-span-3 md:col-span-2 flex justify-end gap-1.5">
								<button
									type="button"
									onClick={() => startEdit(idx)}
									className="w-7 h-7 flex items-center justify-center border border-border text-disabledGray hover:text-gold hover:border-gold transition-colors"
								>
									<FaEdit size={10} />
								</button>
								<button
									type="button"
									onClick={() => {
										if (confirm(`${p.name} silinsin mi?`)) deletePlayer(idx);
									}}
									className="w-7 h-7 flex items-center justify-center border border-border text-disabledGray hover:text-blood hover:border-blood transition-colors"
								>
									<FaTrash size={10} />
								</button>
							</div>
						</div>
					))
				)}
			</div>
		</section>
	);
}

// ─── Guilds section ───────────────────────────
const emptyGuild: GuildItem = {
	rank: 0,
	name: "",
	leader: "",
	emperor: "Şinsu",
	score: 0,
	members: 0,
};

function GuildsSection() {
	const { guilds, addGuild, updateGuild, deleteGuild, resetGuilds } = useCMS();
	const [showForm, setShowForm] = useState(false);
	const [editingRank, setEditingRank] = useState<number | null>(null);
	const [form, setForm] = useState<GuildItem>(emptyGuild);

	const update = <K extends keyof GuildItem>(key: K, value: GuildItem[K]) =>
		setForm((p) => ({ ...p, [key]: value }));

	const startNew = () => {
		const nextRank =
			guilds.length === 0 ? 1 : Math.max(...guilds.map((g) => g.rank)) + 1;
		setForm({ ...emptyGuild, rank: nextRank });
		setEditingRank(null);
		setShowForm(true);
	};
	const startEdit = (g: GuildItem) => {
		setForm(g);
		setEditingRank(g.rank);
		setShowForm(true);
	};
	const cancel = () => {
		setShowForm(false);
		setEditingRank(null);
		setForm(emptyGuild);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (editingRank !== null) updateGuild(editingRank, form);
		else addGuild(form);
		cancel();
	};

	return (
		<section>
			<div className="flex items-center justify-between mb-5 flex-wrap gap-3">
				<h2 className="font-display text-bone text-xl font-bold flex items-center gap-2">
					<FaShieldAlt className="text-gold" size={14} />
					Loncalar ({guilds.length})
				</h2>
				<div className="flex gap-2">
					<button
						type="button"
						onClick={() => {
							if (confirm("Loncalar varsayılana dönsün mü?")) resetGuilds();
						}}
						className="inline-flex items-center gap-2 px-3 py-2 border border-border
						text-disabledGray text-[10px] uppercase tracking-[0.25em] font-semibold
						hover:border-blood hover:text-blood transition-colors"
					>
						<FaUndo size={10} />
						Sıfırla
					</button>
					<button
						type="button"
						onClick={startNew}
						className="inline-flex items-center gap-2 px-4 py-2 bg-blood text-bone
						text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood
						hover:bg-gold hover:text-ink hover:border-gold transition-all"
					>
						<FaPlus size={10} />
						Yeni Lonca
					</button>
				</div>
			</div>

			{showForm && (
				<form
					onSubmit={handleSubmit}
					className="bg-cardBg border border-gold/40 p-6 mb-5 grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in"
				>
					<Input
						id="guild-name"
						label="Lonca Adı"
						required
						value={form.name}
						onChange={(e) => update("name", e.target.value)}
					/>
					<Input
						id="guild-leader"
						label="Lider"
						required
						value={form.leader}
						onChange={(e) => update("leader", e.target.value)}
					/>
					<div className="flex flex-col gap-1.5">
						<label className="text-xs uppercase tracking-widest text-disabledGray font-semibold">
							İmparator
						</label>
						<select
							value={form.emperor}
							onChange={(e) =>
								update("emperor", e.target.value as GuildItem["emperor"])
							}
							className="bg-darkBg text-bone border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-gold transition-colors"
						>
							<option value="Şinsu">Şinsu</option>
							<option value="Çunco">Çunco</option>
							<option value="Çinno">Çinno</option>
						</select>
					</div>
					<Input
						id="guild-score"
						label="Skor"
						type="number"
						min={0}
						required
						value={form.score}
						onChange={(e) => update("score", parseInt(e.target.value || "0"))}
					/>
					<Input
						id="guild-members"
						label="Üye Sayısı"
						type="number"
						min={0}
						required
						value={form.members}
						onChange={(e) => update("members", parseInt(e.target.value || "0"))}
					/>
					<div className="md:col-span-3 flex justify-end gap-2 mt-2">
						<button
							type="button"
							onClick={cancel}
							className="px-4 py-2 border border-border text-disabledGray text-[10px] uppercase tracking-[0.25em] font-semibold hover:border-bone hover:text-bone transition-colors"
						>
							İptal
						</button>
						<button
							type="submit"
							className="inline-flex items-center gap-2 px-5 py-2 bg-blood text-bone text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm border border-blood hover:bg-gold hover:text-ink hover:border-gold transition-all"
						>
							<FaCheck size={10} />
							{editingRank !== null ? "Güncelle" : "Kaydet"}
						</button>
					</div>
				</form>
			)}

			<div className="bg-cardBg border border-border">
				<div className="grid grid-cols-12 px-4 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
					<span className="col-span-3">Lonca</span>
					<span className="col-span-3 hidden md:block">Lider</span>
					<span className="col-span-2 hidden md:block">İmparator</span>
					<span className="col-span-2 md:col-span-1 text-center">Üye</span>
					<span className="col-span-3 md:col-span-1 text-right">Skor</span>
					<span className="col-span-3 md:col-span-2 text-right">İşlem</span>
				</div>
				{guilds.length === 0 ? (
					<div className="p-10 text-center text-disabledGray text-sm">
						Henüz lonca yok.
					</div>
				) : (
					guilds.map((g) => (
						<div
							key={g.rank}
							className="grid grid-cols-12 px-4 py-3 items-center border-b border-border last:border-0
							hover:bg-darkBg/40 transition-colors"
						>
							<div className="col-span-3 text-bone text-sm font-semibold">
								{g.name}
							</div>
							<div className="hidden md:block col-span-3 text-disabledGray text-xs">
								{g.leader}
							</div>
							<div className="hidden md:block col-span-2 text-disabledGray text-xs uppercase tracking-widest">
								{g.emperor}
							</div>
							<div className="col-span-2 md:col-span-1 text-center text-bone text-sm">
								{g.members}
							</div>
							<div className="col-span-3 md:col-span-1 text-right text-blood font-bold">
								{g.score.toLocaleString("tr-TR")}
							</div>
							<div className="col-span-3 md:col-span-2 flex justify-end gap-1.5">
								<button
									type="button"
									onClick={() => startEdit(g)}
									className="w-7 h-7 flex items-center justify-center border border-border text-disabledGray hover:text-gold hover:border-gold transition-colors"
								>
									<FaEdit size={10} />
								</button>
								<button
									type="button"
									onClick={() => {
										if (confirm(`${g.name} silinsin mi?`)) deleteGuild(g.rank);
									}}
									className="w-7 h-7 flex items-center justify-center border border-border text-disabledGray hover:text-blood hover:border-blood transition-colors"
								>
									<FaTrash size={10} />
								</button>
							</div>
						</div>
					))
				)}
			</div>
		</section>
	);
}

export default function RankingsAdminPage() {
	return (
		<AdminShell
			title="Sıralama Yönetimi"
			subtitle="Ana sayfada gösterilen oyuncu ve lonca sıralamalarını yönet. Skorlar otomatik sıralanır."
		>
			<PlayersSection />
			<GuildsSection />
		</AdminShell>
	);
}
