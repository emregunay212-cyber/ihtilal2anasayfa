import { NextRequest, NextResponse } from "next/server";
import { getAccountStore, type Account } from "@/lib/accounts";

export const runtime = "nodejs";

interface ActionResponse {
	ok: boolean;
	error?: string;
}

interface PatchBody {
	status?: Account["status"];
	cash?: number;
}

interface RouteContext {
	params: { id: string };
}

/**
 * PATCH /api/admin/accounts/[id]
 * Update account status or cash. Admin only.
 */
export async function PATCH(
	req: NextRequest,
	{ params }: RouteContext,
): Promise<NextResponse<ActionResponse>> {
	const id = parseInt(params.id, 10);
	if (Number.isNaN(id)) {
		return NextResponse.json(
			{ ok: false, error: "Geçersiz id" },
			{ status: 400 },
		);
	}

	let body: PatchBody;
	try {
		body = (await req.json()) as PatchBody;
	} catch {
		return NextResponse.json(
			{ ok: false, error: "Geçersiz istek" },
			{ status: 400 },
		);
	}

	const patch: Partial<Account> = {};
	if (body.status && ["OK", "BLOCK", "SUSPECT"].includes(body.status)) {
		patch.status = body.status;
	}
	if (typeof body.cash === "number" && body.cash >= 0) {
		patch.cash = body.cash;
	}

	if (Object.keys(patch).length === 0) {
		return NextResponse.json(
			{ ok: false, error: "Güncellenecek alan yok" },
			{ status: 400 },
		);
	}

	try {
		const store = getAccountStore();
		await store.update(id, patch);
		return NextResponse.json({ ok: true });
	} catch (err: unknown) {
		const message = err instanceof Error ? err.message : "Sunucu hatası";
		return NextResponse.json({ ok: false, error: message }, { status: 500 });
	}
}

/**
 * DELETE /api/admin/accounts/[id]
 * Delete account. Admin only.
 */
export async function DELETE(
	_req: NextRequest,
	{ params }: RouteContext,
): Promise<NextResponse<ActionResponse>> {
	const id = parseInt(params.id, 10);
	if (Number.isNaN(id)) {
		return NextResponse.json(
			{ ok: false, error: "Geçersiz id" },
			{ status: 400 },
		);
	}

	try {
		const store = getAccountStore();
		await store.delete(id);
		return NextResponse.json({ ok: true });
	} catch (err: unknown) {
		const message = err instanceof Error ? err.message : "Sunucu hatası";
		return NextResponse.json({ ok: false, error: message }, { status: 500 });
	}
}
