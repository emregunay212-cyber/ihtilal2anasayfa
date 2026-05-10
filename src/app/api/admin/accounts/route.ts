import { NextResponse } from "next/server";
import { getAccountStore, toPublic, type PublicAccount } from "@/lib/accounts";

export const runtime = "nodejs";

interface ListResponse {
	ok: boolean;
	accounts?: PublicAccount[];
	error?: string;
}

/**
 * GET /api/admin/accounts
 * List all accounts (admin only).
 *
 * NOTE: This endpoint is currently UNPROTECTED in dev. In production:
 *   - Add admin session check (e.g. read cookie set by /admin/login)
 *   - Or use HTTP basic auth
 *   - Or use Vercel/Cloudflare access policies
 */
export async function GET(): Promise<NextResponse<ListResponse>> {
	try {
		const store = getAccountStore();
		const all = await store.list();
		return NextResponse.json({
			ok: true,
			accounts: all.map(toPublic),
		});
	} catch (err: unknown) {
		const message = err instanceof Error ? err.message : "Sunucu hatası";
		return NextResponse.json({ ok: false, error: message }, { status: 500 });
	}
}
