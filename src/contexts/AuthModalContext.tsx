"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

export type AuthModalState = "closed" | "login" | "register";

interface AuthModalContextValue {
	state: AuthModalState;
	open: (modal: Exclude<AuthModalState, "closed">) => void;
	close: () => void;
	switchTo: (modal: Exclude<AuthModalState, "closed">) => void;
}

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

interface ProviderProps {
	children: React.ReactNode;
}

export function AuthModalProvider({ children }: ProviderProps) {
	const [state, setState] = useState<AuthModalState>("closed");

	const open = useCallback((modal: Exclude<AuthModalState, "closed">) => {
		setState(modal);
	}, []);

	const close = useCallback(() => {
		setState("closed");
	}, []);

	const switchTo = useCallback((modal: Exclude<AuthModalState, "closed">) => {
		setState(modal);
	}, []);

	return (
		<AuthModalContext.Provider value={{ state, open, close, switchTo }}>
			{children}
		</AuthModalContext.Provider>
	);
}

export function useAuthModal(): AuthModalContextValue {
	const ctx = useContext(AuthModalContext);
	if (!ctx) {
		throw new Error("useAuthModal must be used within AuthModalProvider");
	}
	return ctx;
}
