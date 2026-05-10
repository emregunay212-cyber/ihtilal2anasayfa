import { NextRequest, NextResponse } from "next/server";
import { getAccountStore, toPublic, type PublicAccount } from "@/lib/accounts";

export const runtime = "nodejs";

interface MeResponse {
	ok: boolean;
	error?: string;
	account?: PublicAccount;
}

/**
 * GET /api/auth/me?login=foo
 * Returns current user account by login (passed from client localStorage).
 *
 * NOTE: In production this should use a signed session cookie / JWT.
 * For now we accept the login as a query param — client trusts its own session.
 */
export async function GET(req: NextRequest): Promise<NextResponse<MeResponse>> {
	const { searchParams } = new URL(req.url);
	const login = (searchParams.get("login") ?? "").trim().toLowerCase();

	if (!login) {
		return NextResponse.json(
			{ ok: false, error: "Oturum bulunamadı" },
			{ status: 401 },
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
		return NextResponse.json({ ok: true, account: toPublic(account) });
	} catch (err: unknown) {
		const message = err instanceof Error ? err.message : "Sunucu hatası";
		return NextResponse.json({ ok: false, error: message }, { status: 500 });
	}
}
