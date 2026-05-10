import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";

export const runtime = "nodejs";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB
const MAX_VIDEO_SIZE = 50 * 1024 * 1024; // 50 MB

const ALLOWED_IMAGE_TYPES = [
	"image/jpeg",
	"image/png",
	"image/webp",
	"image/gif",
];
const ALLOWED_VIDEO_TYPES = [
	"video/mp4",
	"video/webm",
	"video/quicktime",
	"video/x-matroska",
];

interface UploadResponse {
	ok: boolean;
	url?: string;
	name?: string;
	size?: number;
	type?: "image" | "video";
	storage?: "local" | "vercel-blob";
	error?: string;
}

function safeName(original: string): string {
	const ext = path.extname(original).toLowerCase();
	const stem = path
		.basename(original, ext)
		.replace(/[^a-zA-Z0-9_-]/g, "_")
		.slice(0, 40);
	const hash = crypto.randomBytes(4).toString("hex");
	const ts = Date.now();
	return `${stem}-${ts}-${hash}${ext}`;
}

/**
 * Save to Vercel Blob (production / Vercel deploy).
 * Auto-used when BLOB_READ_WRITE_TOKEN env var is present.
 */
async function saveToBlob(
	file: Blob,
	filename: string,
	subDir: string,
): Promise<string> {
	const { put } = await import("@vercel/blob");
	const blob = await put(`uploads/${subDir}/${filename}`, file, {
		access: "public",
		addRandomSuffix: false,
	});
	return blob.url;
}

/**
 * Save to local /public/uploads/ (dev / self-hosted VPS).
 */
async function saveLocal(
	file: Blob,
	filename: string,
	subDir: string,
): Promise<string> {
	const uploadDir = path.join(process.cwd(), "public", "uploads", subDir);
	await mkdir(uploadDir, { recursive: true });
	const buffer = Buffer.from(await file.arrayBuffer());
	const filePath = path.join(uploadDir, filename);
	await writeFile(filePath, buffer);
	return `/uploads/${subDir}/${filename}`;
}

export async function POST(
	req: NextRequest,
): Promise<NextResponse<UploadResponse>> {
	try {
		const formData = await req.formData();
		const file = formData.get("file");

		if (!file || !(file instanceof Blob)) {
			return NextResponse.json(
				{ ok: false, error: "Dosya bulunamadı (file alanı boş)" },
				{ status: 400 },
			);
		}

		const mime = file.type;
		const size = file.size;
		const isImage = ALLOWED_IMAGE_TYPES.includes(mime);
		const isVideo = ALLOWED_VIDEO_TYPES.includes(mime);

		if (!isImage && !isVideo) {
			return NextResponse.json(
				{
					ok: false,
					error: `Desteklenmeyen tür: ${mime}. İzinli: JPG/PNG/WebP/GIF, MP4/WebM/MOV/MKV`,
				},
				{ status: 415 },
			);
		}

		const limit = isImage ? MAX_IMAGE_SIZE : MAX_VIDEO_SIZE;
		if (size > limit) {
			const limitMB = limit / (1024 * 1024);
			return NextResponse.json(
				{
					ok: false,
					error: `Dosya çok büyük. Limit: ${limitMB} MB, dosya: ${(size / (1024 * 1024)).toFixed(1)} MB`,
				},
				{ status: 413 },
			);
		}

		const originalName =
			(file as File).name ?? `upload-${isImage ? "img" : "vid"}`;
		const filename = safeName(originalName);
		const subDir = isImage ? "images" : "videos";

		// Auto-detect storage: Vercel Blob if token is set, else local FS
		const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
		const url = useBlob
			? await saveToBlob(file, filename, subDir)
			: await saveLocal(file, filename, subDir);

		return NextResponse.json({
			ok: true,
			url,
			name: originalName,
			size,
			type: isImage ? "image" : "video",
			storage: useBlob ? "vercel-blob" : "local",
		});
	} catch (err) {
		const message =
			err instanceof Error ? err.message : "Bilinmeyen yükleme hatası";
		return NextResponse.json({ ok: false, error: message }, { status: 500 });
	}
}

export async function GET(): Promise<NextResponse> {
	const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
	return NextResponse.json({
		ok: true,
		message: "Upload endpoint hazır",
		storage: useBlob ? "vercel-blob" : "local",
		limits: {
			image: `${MAX_IMAGE_SIZE / (1024 * 1024)} MB`,
			video: `${MAX_VIDEO_SIZE / (1024 * 1024)} MB`,
		},
		allowedTypes: {
			image: ALLOWED_IMAGE_TYPES,
			video: ALLOWED_VIDEO_TYPES,
		},
	});
}
