import { promises as fs } from "fs";
import path from "path";
import type { Account, AccountAdapter } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const ACCOUNTS_FILE = path.join(DATA_DIR, "accounts.json");

interface FileShape {
	nextId: number;
	accounts: Account[];
}

const empty: FileShape = { nextId: 1, accounts: [] };

async function ensureFile(): Promise<void> {
	try {
		await fs.mkdir(DATA_DIR, { recursive: true });
		await fs.access(ACCOUNTS_FILE);
	} catch {
		await fs.writeFile(ACCOUNTS_FILE, JSON.stringify(empty, null, 2), "utf-8");
	}
}

async function readAll(): Promise<FileShape> {
	await ensureFile();
	const raw = await fs.readFile(ACCOUNTS_FILE, "utf-8");
	try {
		const parsed = JSON.parse(raw) as Partial<FileShape>;
		return {
			nextId: parsed.nextId ?? 1,
			accounts: parsed.accounts ?? [],
		};
	} catch {
		return { ...empty };
	}
}

async function writeAll(data: FileShape): Promise<void> {
	await ensureFile();
	await fs.writeFile(ACCOUNTS_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export class FileAccountStore implements AccountAdapter {
	async findByLogin(login: string): Promise<Account | null> {
		const data = await readAll();
		const target = login.toLowerCase();
		return data.accounts.find((a) => a.login.toLowerCase() === target) ?? null;
	}

	async findByEmail(email: string): Promise<Account | null> {
		const data = await readAll();
		const target = email.toLowerCase();
		return data.accounts.find((a) => a.email.toLowerCase() === target) ?? null;
	}

	async create(input: Omit<Account, "id" | "createdAt">): Promise<Account> {
		const data = await readAll();

		// Uniqueness checks
		const loginLower = input.login.toLowerCase();
		const emailLower = input.email.toLowerCase();
		if (data.accounts.some((a) => a.login.toLowerCase() === loginLower)) {
			throw new Error("DUPLICATE_LOGIN");
		}
		if (data.accounts.some((a) => a.email.toLowerCase() === emailLower)) {
			throw new Error("DUPLICATE_EMAIL");
		}

		const account: Account = {
			...input,
			id: data.nextId,
			createdAt: new Date().toISOString(),
		};
		const next: FileShape = {
			nextId: data.nextId + 1,
			accounts: [...data.accounts, account],
		};
		await writeAll(next);
		return account;
	}

	async touchLogin(id: number): Promise<void> {
		const data = await readAll();
		const idx = data.accounts.findIndex((a) => a.id === id);
		if (idx < 0) return;
		const updated: Account = {
			...data.accounts[idx],
			lastLoginAt: new Date().toISOString(),
		};
		const accounts = [...data.accounts];
		accounts[idx] = updated;
		await writeAll({ ...data, accounts });
	}

	async list(): Promise<Account[]> {
		const data = await readAll();
		return [...data.accounts].sort(
			(a, b) =>
				new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
		);
	}

	async delete(id: number): Promise<void> {
		const data = await readAll();
		await writeAll({
			...data,
			accounts: data.accounts.filter((a) => a.id !== id),
		});
	}

	async update(id: number, patch: Partial<Account>): Promise<void> {
		const data = await readAll();
		const accounts = data.accounts.map((a) =>
			a.id === id ? { ...a, ...patch } : a,
		);
		await writeAll({ ...data, accounts });
	}
}
