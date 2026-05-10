import { NextRequest, NextResponse } from "next/server";
import {
	getAccountStore,
	hashPassword,
	isValidLogin,
	isValidEmail,
	isValidPassword,
	toPublic,
	type PublicAccount,
} from "@/lib/accounts";

export const runtime = "nodejs";

interface RegisterBody {
	login?: unknown;
	password?: unknown;
	email?: unknown;
	socialId?: unknown;
}

interface RegisterResponse {
	ok: boolean;
	error?: string;
	account?: PublicAccount;
}

export async function POST(
	req: NextRequest,
): Promise<NextResponse<RegisterResponse>> {
	let body: RegisterBody;
	try {
		body = (await req.json()) as RegisterBody;
	} catch {
		return NextResponse.json(
			{ ok: false, error: "Geçersiz istek formatı" },
			{ status: 400 },
		);
	}

	const login =
		typeof body.login === "string" ? body.login.trim().toLowerCase() : "";
	const password = typeof body.password === "string" ? body.password : "";
	const email =
		typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
	const socialId =
		typeof body.socialId === "string" && body.socialId.trim()
			? body.socialId.trim()
			: undefined;

	if (!isValidLogin(login)) {
		return NextResponse.json(
			{
				ok: false,
				error:
					"Kullanıcı adı 4-16 karakter arasında olmalı, sadece a-z, 0-9, _ kullanılabilir",
			},
			{ status: 400 },
		);
	}
	if (!isValidEmail(email)) {
		return NextResponse.json(
			{ ok: false, error: "Geçerli bir e-posta gir" },
			{ status: 400 },
		);
	}
	if (!isValidPassword(password)) {
		return NextResponse.json(
			{ ok: false, error: "Şifre en az 6 karakter olmalı" },
			{ status: 400 },
		);
	}

	try {
		const store = getAccountStore();

		const existingByLogin = await store.findByLogin(login);
		if (existingByLogin) {
			return NextResponse.json(
				{ ok: false, error: "Bu kullanıcı adı zaten alınmış" },
				{ status: 409 },
			);
		}

		const existingByEmail = await store.findByEmail(email);
		if (existingByEmail) {
			return NextResponse.json(
				{ ok: false, error: "Bu e-posta zaten kayıtlı" },
				{ status: 409 },
			);
		}

		const passwordHash = await hashPassword(password);
		const created = await store.create({
			login,
			passwordHash,
			email,
			socialId,
			status: "OK",
			cash: 0,
		});

		return NextResponse.json({ ok: true, account: toPublic(created) });
	} catch (err: unknown) {
		const message = err instanceof Error ? err.message : "Bilinmeyen hata";
		// Translate adapter errors
		if (message === "DUPLICATE_LOGIN") {
			return NextResponse.json(
				{ ok: false, error: "Bu kullanıcı adı zaten alınmış" },
				{ status: 409 },
			);
		}
		if (message === "DUPLICATE_EMAIL") {
			return NextResponse.json(
				{ ok: false, error: "Bu e-posta zaten kayıtlı" },
				{ status: 409 },
			);
		}
		return NextResponse.json({ ok: false, error: message }, { status: 500 });
	}
}
