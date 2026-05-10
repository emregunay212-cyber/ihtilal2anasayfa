"use client";

import React, {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";

import { news as defaultNews, NewsItem } from "@/mock/news";
import { events as defaultEvents, EventItem } from "@/mock/events";
import { topGuilds as defaultGuilds, GuildItem } from "@/mock/guilds";

// ─── Storage keys ─────────────────────────────
const NEWS_KEY = "ihtilal2-cms-news";
const MEDIA_KEY = "ihtilal2-cms-media";
const EVENTS_KEY = "ihtilal2-cms-events";
const PLAYERS_KEY = "ihtilal2-cms-players";
const GUILDS_KEY = "ihtilal2-cms-guilds";
const TICKETS_KEY = "ihtilal2-cms-tickets";
const MY_TICKETS_KEY = "ihtilal2-my-tickets";

// ─── Types ─────────────────────────────────────
export type MediaPlacement = "none" | "intro" | "gallery" | "hero";

export interface MediaItem {
	id: string;
	type: "image" | "video";
	name: string;
	url: string; // /uploads/... served from public, or external URL for embed
	uploadedAt: string;
	size?: number;
	/** Where this media appears on the site. Default: "none" (only in library). */
	placement?: MediaPlacement;
}

export interface PlayerItem {
	rank: number;
	name: string;
	guild: string;
	level: number;
	pvpKills: number;
	playtimeHours: number;
}

export interface SupportTicketReply {
	id: string;
	from: "user" | "gm";
	author: string;
	message: string;
	createdAt: string;
}

export interface SupportTicket {
	id: string;
	name: string;
	email: string;
	subject: string;
	message: string;
	createdAt: string;
	status: "open" | "answered" | "closed";
	replies: SupportTicketReply[];
}

// ─── Default data ─────────────────────────────
const defaultPlayers: PlayerItem[] = [
	{
		rank: 1,
		name: "DarkKnight",
		guild: "İhtilal",
		level: 105,
		pvpKills: 2841,
		playtimeHours: 1842,
	},
	{
		rank: 2,
		name: "ShadowBlade",
		guild: "Kıyamet",
		level: 105,
		pvpKills: 2317,
		playtimeHours: 1654,
	},
	{
		rank: 3,
		name: "DragonSlayer",
		guild: "İhtilal",
		level: 104,
		pvpKills: 1984,
		playtimeHours: 1421,
	},
	{
		rank: 4,
		name: "IronFist",
		guild: "Fırtına",
		level: 103,
		pvpKills: 1756,
		playtimeHours: 1387,
	},
	{
		rank: 5,
		name: "BloodRaven",
		guild: "Kıyamet",
		level: 102,
		pvpKills: 1541,
		playtimeHours: 1298,
	},
];

// ─── Context value ─────────────────────────────
interface CMSContextValue {
	isReady: boolean;

	// News
	news: NewsItem[];
	addNews: (item: Omit<NewsItem, "id">) => void;
	updateNews: (id: number, patch: Partial<NewsItem>) => void;
	deleteNews: (id: number) => void;
	resetNews: () => void;

	// Media
	media: MediaItem[];
	addMedia: (item: Omit<MediaItem, "id" | "uploadedAt">) => MediaItem;
	deleteMedia: (id: string) => void;
	updateMediaPlacement: (id: string, placement: MediaPlacement) => void;

	// Events
	events: EventItem[];
	addEvent: (item: EventItem) => void;
	updateEvent: (index: number, patch: Partial<EventItem>) => void;
	deleteEvent: (index: number) => void;
	resetEvents: () => void;

	// Players
	players: PlayerItem[];
	addPlayer: (item: PlayerItem) => void;
	updatePlayer: (index: number, patch: Partial<PlayerItem>) => void;
	deletePlayer: (index: number) => void;
	resetPlayers: () => void;

	// Guilds
	guilds: GuildItem[];
	addGuild: (item: GuildItem) => void;
	updateGuild: (rank: number, patch: Partial<GuildItem>) => void;
	deleteGuild: (rank: number) => void;
	resetGuilds: () => void;

	// Support tickets
	tickets: SupportTicket[];
	myTicketIds: string[];
	addTicket: (
		input: Omit<SupportTicket, "id" | "createdAt" | "status" | "replies">,
	) => SupportTicket;
	replyTicket: (
		id: string,
		message: string,
		author: string,
		from: "user" | "gm",
	) => void;
	updateTicketStatus: (id: string, status: SupportTicket["status"]) => void;
	deleteTicket: (id: string) => void;
}

const CMSContext = createContext<CMSContextValue | null>(null);

// ─── Helpers ─────────────────────────────────
function safeRead<T>(key: string, fallback: T): T {
	try {
		const raw =
			typeof window !== "undefined" ? localStorage.getItem(key) : null;
		if (!raw) return fallback;
		return JSON.parse(raw) as T;
	} catch {
		return fallback;
	}
}

function safeWrite(key: string, value: unknown): void {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// quota or unavailable — ignore
	}
}

function genId(): string {
	return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// ─── Provider ─────────────────────────────────
interface ProviderProps {
	children: React.ReactNode;
}

export function CMSProvider({ children }: ProviderProps) {
	const [news, setNews] = useState<NewsItem[]>(defaultNews);
	const [media, setMedia] = useState<MediaItem[]>([]);
	const [events, setEvents] = useState<EventItem[]>(defaultEvents);
	const [players, setPlayers] = useState<PlayerItem[]>(defaultPlayers);
	const [myTicketIds, setMyTicketIds] = useState<string[]>([]);
	const [guilds, setGuilds] = useState<GuildItem[]>(defaultGuilds);
	const [tickets, setTickets] = useState<SupportTicket[]>([]);
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		setNews(safeRead(NEWS_KEY, defaultNews));
		setMedia(safeRead(MEDIA_KEY, []));
		setEvents(safeRead(EVENTS_KEY, defaultEvents));
		setPlayers(safeRead(PLAYERS_KEY, defaultPlayers));
		setGuilds(safeRead(GUILDS_KEY, defaultGuilds));
		setTickets(safeRead(TICKETS_KEY, []));
		setMyTicketIds(safeRead(MY_TICKETS_KEY, []));
		setIsReady(true);
	}, []);

	// ─── News ─────────────────
	const persistNews = useCallback((next: NewsItem[]) => {
		setNews(next);
		safeWrite(NEWS_KEY, next);
	}, []);

	const addNews = useCallback(
		(item: Omit<NewsItem, "id">) => {
			const nextId = (news.reduce((m, n) => Math.max(m, n.id), 0) || 0) + 1;
			persistNews([{ ...item, id: nextId }, ...news]);
		},
		[news, persistNews],
	);

	const updateNews = useCallback(
		(id: number, patch: Partial<NewsItem>) => {
			persistNews(news.map((n) => (n.id === id ? { ...n, ...patch } : n)));
		},
		[news, persistNews],
	);

	const deleteNews = useCallback(
		(id: number) => {
			persistNews(news.filter((n) => n.id !== id));
		},
		[news, persistNews],
	);

	const resetNews = useCallback(() => persistNews(defaultNews), [persistNews]);

	// ─── Media ────────────────
	const persistMedia = useCallback((next: MediaItem[]) => {
		setMedia(next);
		safeWrite(MEDIA_KEY, next);
	}, []);

	const addMedia = useCallback(
		(item: Omit<MediaItem, "id" | "uploadedAt">): MediaItem => {
			const next: MediaItem = {
				...item,
				id: genId(),
				uploadedAt: new Date().toISOString(),
			};
			persistMedia([next, ...media]);
			return next;
		},
		[media, persistMedia],
	);

	const deleteMedia = useCallback(
		(id: string) => persistMedia(media.filter((m) => m.id !== id)),
		[media, persistMedia],
	);

	const updateMediaPlacement = useCallback(
		(id: string, placement: MediaPlacement) => {
			// "intro" and "hero" are unique — clear from others first
			const exclusive = placement === "intro" || placement === "hero";
			persistMedia(
				media.map((m) => {
					if (m.id === id) return { ...m, placement };
					if (exclusive && m.placement === placement) {
						return { ...m, placement: "none" as MediaPlacement };
					}
					return m;
				}),
			);
		},
		[media, persistMedia],
	);

	// ─── Events ──────────────
	const persistEvents = useCallback((next: EventItem[]) => {
		setEvents(next);
		safeWrite(EVENTS_KEY, next);
	}, []);

	const addEvent = useCallback(
		(item: EventItem) => persistEvents([...events, item]),
		[events, persistEvents],
	);

	const updateEvent = useCallback(
		(index: number, patch: Partial<EventItem>) => {
			persistEvents(
				events.map((e, i) => (i === index ? { ...e, ...patch } : e)),
			);
		},
		[events, persistEvents],
	);

	const deleteEvent = useCallback(
		(index: number) => persistEvents(events.filter((_, i) => i !== index)),
		[events, persistEvents],
	);

	const resetEvents = useCallback(
		() => persistEvents(defaultEvents),
		[persistEvents],
	);

	// ─── Players ─────────────
	const persistPlayers = useCallback((next: PlayerItem[]) => {
		setPlayers(next);
		safeWrite(PLAYERS_KEY, next);
	}, []);

	const addPlayer = useCallback(
		(item: PlayerItem) => persistPlayers([...players, item]),
		[players, persistPlayers],
	);

	const updatePlayer = useCallback(
		(index: number, patch: Partial<PlayerItem>) => {
			persistPlayers(
				players.map((p, i) => (i === index ? { ...p, ...patch } : p)),
			);
		},
		[players, persistPlayers],
	);

	const deletePlayer = useCallback(
		(index: number) => persistPlayers(players.filter((_, i) => i !== index)),
		[players, persistPlayers],
	);

	const resetPlayers = useCallback(
		() => persistPlayers(defaultPlayers),
		[persistPlayers],
	);

	// ─── Guilds ──────────────
	const persistGuilds = useCallback((next: GuildItem[]) => {
		setGuilds(next);
		safeWrite(GUILDS_KEY, next);
	}, []);

	const addGuild = useCallback(
		(item: GuildItem) => persistGuilds([...guilds, item]),
		[guilds, persistGuilds],
	);

	const updateGuild = useCallback(
		(rank: number, patch: Partial<GuildItem>) => {
			persistGuilds(
				guilds.map((g) => (g.rank === rank ? { ...g, ...patch } : g)),
			);
		},
		[guilds, persistGuilds],
	);

	const deleteGuild = useCallback(
		(rank: number) => persistGuilds(guilds.filter((g) => g.rank !== rank)),
		[guilds, persistGuilds],
	);

	const resetGuilds = useCallback(
		() => persistGuilds(defaultGuilds),
		[persistGuilds],
	);

	// ─── Tickets ─────────────
	const persistTickets = useCallback((next: SupportTicket[]) => {
		setTickets(next);
		safeWrite(TICKETS_KEY, next);
	}, []);

	const persistMyTicketIds = useCallback((next: string[]) => {
		setMyTicketIds(next);
		safeWrite(MY_TICKETS_KEY, next);
	}, []);

	const addTicket = useCallback(
		(
			input: Omit<SupportTicket, "id" | "createdAt" | "status" | "replies">,
		): SupportTicket => {
			const next: SupportTicket = {
				...input,
				id: genId(),
				createdAt: new Date().toISOString(),
				status: "open",
				replies: [],
			};
			persistTickets([next, ...tickets]);
			persistMyTicketIds([next.id, ...myTicketIds]);
			return next;
		},
		[tickets, persistTickets, myTicketIds, persistMyTicketIds],
	);

	const replyTicket = useCallback(
		(id: string, message: string, author: string, from: "user" | "gm") => {
			const reply: SupportTicketReply = {
				id: genId(),
				from,
				author,
				message,
				createdAt: new Date().toISOString(),
			};
			persistTickets(
				tickets.map((t) =>
					t.id === id
						? {
								...t,
								status: from === "gm" ? "answered" : t.status,
								replies: [...t.replies, reply],
						  }
						: t,
				),
			);
		},
		[tickets, persistTickets],
	);

	const updateTicketStatus = useCallback(
		(id: string, status: SupportTicket["status"]) => {
			persistTickets(tickets.map((t) => (t.id === id ? { ...t, status } : t)));
		},
		[tickets, persistTickets],
	);

	const deleteTicket = useCallback(
		(id: string) => persistTickets(tickets.filter((t) => t.id !== id)),
		[tickets, persistTickets],
	);

	return (
		<CMSContext.Provider
			value={{
				isReady,
				news,
				addNews,
				updateNews,
				deleteNews,
				resetNews,
				media,
				addMedia,
				deleteMedia,
				updateMediaPlacement,
				events,
				addEvent,
				updateEvent,
				deleteEvent,
				resetEvents,
				players,
				addPlayer,
				updatePlayer,
				deletePlayer,
				resetPlayers,
				guilds,
				addGuild,
				updateGuild,
				deleteGuild,
				resetGuilds,
				tickets,
				myTicketIds,
				addTicket,
				replyTicket,
				updateTicketStatus,
				deleteTicket,
			}}
		>
			{children}
		</CMSContext.Provider>
	);
}

export function useCMS(): CMSContextValue {
	const ctx = useContext(CMSContext);
	if (!ctx) {
		throw new Error("useCMS must be used within CMSProvider");
	}
	return ctx;
}
