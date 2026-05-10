import { NextRequest, NextResponse } from "next/server";
import {
	getAccountStore,
	hashPassword,
	verifyPassword,
	isValidPassword,
} from "@/lib/accounts";

export const runtime = "nodejs";

interface Body {
	login?: unknown;
	currentPassword?: unknown;
	newPassword?: unknown;
}

interface Resp {
	ok: boolean;
	error?: string;
}

export async function POST(req: NextRequest): Promise<NextResponse<Resp>> {
	let body: Body;
	try {
		body = (await req.json()) as Body;
	} catch {
		return NextResponse.json(
			{ ok: false, error: "Geçersiz istek formatı" },
			{ status: 400 },
		);
	}

	const login =
		typeof body.login === "string" ? body.login.trim().toLowerCase() : "";
	const currentPassword =
		typeof body.currentPassword === "string" ? body.currentPassword : "";
	const newPassword =
		typeof body.newPassword === "string" ? body.newPassword : "";

	if (!login || !currentPassword || !newPassword) {
		return NextResponse.json(
			{ ok: false, error: "Tüm alanlar zorunlu" },
			{ status: 400 },
		);
	}
	if (!isValidPassword(newPassword)) {
		return NextResponse.json(
			{ ok: false, error: "Yeni şifre en az 6 karakter olmalı" },
			{ status: 400 },
		);
	}
	if (currentPassword === newPassword) {
		return NextResponse.json(
			{ ok: false, error: "Yeni şifre eskisiyle aynı olamaz" },
			{ status: 400 },
		);
	}

	try {
		const store = getAccountStore();
		const account = await store.findByLogin(login);
		if (!account) {
			return NextResponse.json(
				{ ok: false, error: "Hesap bulunamadı" },
				{ status: 404 },
			);
		}
		const valid = await verifyPassword(currentPassword, account.passwordHash);
		if (!valid) {
			return NextResponse.json(
				{ ok: false, error: "Mevcut şifre hatalı" },
				{ status: 401 },
			);
		}
		const newHash = await hashPassword(newPassword);
		await store.update(account.id, { passwordHash: newHash });
		return NextResponse.json({ ok: true });
	} catch (err: unknown) {
		const message = err instanceof Error ? err.message : "Sunucu hatası";
		return NextResponse.json({ ok: false, error: message }, { status: 500 });
	}
}
