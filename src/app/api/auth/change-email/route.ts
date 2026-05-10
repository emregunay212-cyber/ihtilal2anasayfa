import { NextRequest, NextResponse } from "next/server";
import { getAccountStore, verifyPassword, isValidEmail } from "@/lib/accounts";

export const runtime = "nodejs";

interface Body {
	login?: unknown;
	password?: unknown;
	newEmail?: unknown;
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
	const password = typeof body.password === "string" ? body.password : "";
	const newEmail =
		typeof body.newEmail === "string" ? body.newEmail.trim().toLowerCase() : "";

	if (!login || !password || !newEmail) {
		return NextResponse.json(
			{ ok: false, error: "Tüm alanlar zorunlu" },
			{ status: 400 },
		);
	}
	if (!isValidEmail(newEmail)) {
		return NextResponse.json(
			{ ok: false, error: "Geçerli bir e-posta gir" },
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
		const valid = await verifyPassword(password, account.passwordHash);
		if (!valid) {
			return NextResponse.json(
				{ ok: false, error: "Şifre hatalı" },
				{ status: 401 },
			);
		}
		// Check email not in use by another account
		const conflict = await store.findByEmail(newEmail);
		if (conflict && conflict.id !== account.id) {
			return NextResponse.json(
				{ ok: false, error: "Bu e-posta başka hesaba ait" },
				{ status: 409 },
			);
		}
		await store.update(account.id, { email: newEmail });
		return NextResponse.json({ ok: true });
	} catch (err: unknown) {
		const message = err instanceof Error ? err.message : "Sunucu hatası";
		return NextResponse.json({ ok: false, error: message }, { status: 500 });
	}
}
