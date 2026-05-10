"use client";

import React, {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";

const STORAGE_KEY = "ihtilal2-admin-session";

// NOTE: Mock credentials for prototype. Replace with real backend auth.
const MOCK_USERNAME = "admin";
const MOCK_PASSWORD = "ihtilal2";

interface AdminSession {
	username: string;
	loggedInAt: string;
}

interface AdminAuthContextValue {
	session: AdminSession | null;
	isReady: boolean;
	login: (username: string, password: string) => Promise<boolean>;
	logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

interface ProviderProps {
	children: React.ReactNode;
}

export function AdminAuthProvider({ children }: ProviderProps) {
	const [session, setSession] = useState<AdminSession | null>(null);
	const [isReady, setIsReady] = useState(false);

	// Hydrate from localStorage on mount
	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw) as AdminSession;
				setSession(parsed);
			}
		} catch {
			// ignore
		}
		setIsReady(true);
	}, []);

	const login = useCallback(
		async (username: string, password: string): Promise<boolean> => {
			// Fake delay
			await new Promise((r) => setTimeout(r, 800));
			if (username === MOCK_USERNAME && password === MOCK_PASSWORD) {
				const next: AdminSession = {
					username,
					loggedInAt: new Date().toISOString(),
				};
				setSession(next);
				try {
					localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
				} catch {
					// ignore
				}
				return true;
			}
			return false;
		},
		[],
	);

	const logout = useCallback(() => {
		setSession(null);
		try {
			localStorage.removeItem(STORAGE_KEY);
		} catch {
			// ignore
		}
	}, []);

	return (
		<AdminAuthContext.Provider value={{ session, isReady, login, logout }}>
			{children}
		</AdminAuthContext.Provider>
	);
}

export function useAdminAuth(): AdminAuthContextValue {
	const ctx = useContext(AdminAuthContext);
	if (!ctx) {
		throw new Error("useAdminAuth must be used within AdminAuthProvider");
	}
	return ctx;
}
