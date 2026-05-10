"use client";

import React, {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";

import type { PublicAccount } from "@/lib/accounts";

const SESSION_KEY = "ihtilal2-session";

interface SessionData {
	login: string;
}

interface MeResponse {
	ok: boolean;
	error?: string;
	account?: PublicAccount;
}

interface UserAuthContextValue {
	account: PublicAccount | null;
	isReady: boolean;
	isLoading: boolean;
	setSession: (login: string, persist?: boolean) => void;
	logout: () => void;
	refresh: () => Promise<void>;
}

const UserAuthContext = createContext<UserAuthContextValue | null>(null);

function readSession(): SessionData | null {
	if (typeof window === "undefined") return null;
	try {
		const local = localStorage.getItem(SESSION_KEY);
		if (local) return JSON.parse(local) as SessionData;
		const session = sessionStorage.getItem(SESSION_KEY);
		if (session) return JSON.parse(session) as SessionData;
	} catch {
		// noop
	}
	return null;
}

function writeSession(data: SessionData, persist: boolean): void {
	if (typeof window === "undefined") return;
	try {
		const json = JSON.stringify(data);
		if (persist) {
			localStorage.setItem(SESSION_KEY, json);
			sessionStorage.removeItem(SESSION_KEY);
		} else {
			sessionStorage.setItem(SESSION_KEY, json);
			localStorage.removeItem(SESSION_KEY);
		}
	} catch {
		// noop
	}
}

function clearSession(): void {
	if (typeof window === "undefined") return;
	try {
		localStorage.removeItem(SESSION_KEY);
		sessionStorage.removeItem(SESSION_KEY);
	} catch {
		// noop
	}
}

interface ProviderProps {
	children: React.ReactNode;
}

export function UserAuthProvider({ children }: ProviderProps) {
	const [account, setAccount] = useState<PublicAccount | null>(null);
	const [isReady, setIsReady] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const fetchMe = useCallback(async (login: string) => {
		setIsLoading(true);
		try {
			const res = await fetch(
				`/api/auth/me?login=${encodeURIComponent(login)}`,
				{ cache: "no-store" },
			);
			const data = (await res.json()) as MeResponse;
			if (data.ok && data.account) {
				setAccount(data.account);
			} else {
				clearSession();
				setAccount(null);
			}
		} catch {
			setAccount(null);
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		const sess = readSession();
		if (sess?.login) {
			fetchMe(sess.login).finally(() => setIsReady(true));
		} else {
			setIsReady(true);
		}
	}, [fetchMe]);

	const setSession = useCallback(
		(login: string, persist = true) => {
			writeSession({ login }, persist);
			fetchMe(login);
		},
		[fetchMe],
	);

	const logout = useCallback(() => {
		clearSession();
		setAccount(null);
	}, []);

	const refresh = useCallback(async () => {
		const sess = readSession();
		if (sess?.login) {
			await fetchMe(sess.login);
		}
	}, [fetchMe]);

	return (
		<UserAuthContext.Provider
			value={{ account, isReady, isLoading, setSession, logout, refresh }}
		>
			{children}
		</UserAuthContext.Provider>
	);
}

export function useUserAuth(): UserAuthContextValue {
	const ctx = useContext(UserAuthContext);
	if (!ctx) {
		throw new Error("useUserAuth must be used within UserAuthProvider");
	}
	return ctx;
}
