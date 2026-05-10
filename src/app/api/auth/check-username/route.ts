import { NextRequest, NextResponse } from "next/server";
import { getAccountStore, isValidLogin } from "@/lib/accounts";

export const runtime = "nodejs";

interface CheckResponse {
	available: boolean;
	error?: string;
}

export async function GET(
	req: NextRequest,
): Promise<NextResponse<CheckResponse>> {
	const { searchParams } = new URL(req.url);
	const login = (searchParams.get("login") ?? "").trim().toLowerCase();

	if (!isValidLogin(login)) {
		return NextResponse.json(
			{
				available: false,
				error: "Geçersiz format (4-16 karakter, a-z 0-9 _)",
			},
			{ status: 400 },
		);
	}

	try {
		const store = getAccountStore();
		const existing = await store.findByLogin(login);
		return NextResponse.json({ available: !existing });
	} catch (err: unknown) {
		const message = err instanceof Error ? err.message : "Sunucu hatası";
		return NextResponse.json(
			{ available: false, error: message },
			{ status: 500 },
		);
	}
}
