import { NextRequest, NextResponse } from "next/server";
import {
	getAccountStore,
	verifyPassword,
	toPublic,
	type PublicAccount,
} from "@/lib/accounts";

export const runtime = "nodejs";

interface LoginBody {
	login?: unknown;
	password?: unknown;
}

interface LoginResponse {
	ok: boolean;
	error?: string;
	account?: PublicAccount;
}

export async function POST(
	req: NextRequest,
): Promise<NextResponse<LoginResponse>> {
	let body: LoginBody;
	try {
		body = (await req.json()) as LoginBody;
	} catch {
		return NextResponse.json(
			{ ok: false, error: "Geçersiz istek formatı" },
			{ status: 400 },
		);
	}

	const login =
		typeof body.login === "string" ? body.login.trim().toLowerCase() : "";
	const password = typeof body.password === "string" ? body.password : "";

	if (!login || !password) {
		return NextResponse.json(
			{ ok: false, error: "Kullanıcı adı ve şifre zorunlu" },
			{ status: 400 },
		);
	}

	try {
		const store = getAccountStore();
		const account = await store.findByLogin(login);

		if (!account) {
			return NextResponse.json(
				{ ok: false, error: "Kullanıcı adı veya şifre hatalı" },
				{ status: 401 },
			);
		}

		if (account.status === "BLOCK") {
			return NextResponse.json(
				{ ok: false, error: "Hesap bloklanmış" },
				{ status: 403 },
			);
		}

		const valid = await verifyPassword(password, account.passwordHash);
		if (!valid) {
			return NextResponse.json(
				{ ok: false, error: "Kullanıcı adı veya şifre hatalı" },
				{ status: 401 },
			);
		}

		await store.touchLogin(account.id);

		return NextResponse.json({ ok: true, account: toPublic(account) });
	} catch (err: unknown) {
		const message = err instanceof Error ? err.message : "Sunucu hatası";
		return NextResponse.json({ ok: false, error: message }, { status: 500 });
	}
}
