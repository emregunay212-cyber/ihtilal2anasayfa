/**
 * Vercel Postgres adapter — production storage on Vercel.
 *
 * Auto-detects POSTGRES_URL env var (set by Vercel Postgres integration).
 * Schema is auto-created on first use.
 */

import { sql } from "@vercel/postgres";
import type { Account, AccountAdapter } from "./types";

interface PgRow {
	id: number;
	login: string;
	password_hash: string;
	email: string;
	social_id: string | null;
	status: "OK" | "BLOCK" | "SUSPECT";
	created_at: Date | string;
	last_login_at: Date | string | null;
	cash: number;
}

let schemaReady = false;

async function ensureSchema(): Promise<void> {
	if (schemaReady) return;
	await sql`
		CREATE TABLE IF NOT EXISTS accounts (
			id SERIAL PRIMARY KEY,
			login VARCHAR(30) UNIQUE NOT NULL,
			password_hash VARCHAR(120) NOT NULL,
			email VARCHAR(200) UNIQUE NOT NULL,
			social_id VARCHAR(50),
			status VARCHAR(10) NOT NULL DEFAULT 'OK',
			created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			last_login_at TIMESTAMPTZ,
			cash INTEGER NOT NULL DEFAULT 0
		)
	`;
	await sql`CREATE INDEX IF NOT EXISTS idx_accounts_login ON accounts (LOWER(login))`;
	await sql`CREATE INDEX IF NOT EXISTS idx_accounts_email ON accounts (LOWER(email))`;
	schemaReady = true;
}

function rowToAccount(row: PgRow): Account {
	const result: Account = {
		id: row.id,
		login: row.login,
		passwordHash: row.password_hash,
		email: row.email,
		status: row.status,
		createdAt:
			row.created_at instanceof Date
				? row.created_at.toISOString()
				: new Date(row.created_at).toISOString(),
		cash: row.cash ?? 0,
	};
	if (row.social_id) result.socialId = row.social_id;
	if (row.last_login_at) {
		result.lastLoginAt =
			row.last_login_at instanceof Date
				? row.last_login_at.toISOString()
				: new Date(row.last_login_at).toISOString();
	}
	return result;
}

export class PostgresAccountStore implements AccountAdapter {
	async findByLogin(login: string): Promise<Account | null> {
		await ensureSchema();
		const { rows } = await sql<PgRow>`
			SELECT id, login, password_hash, email, social_id, status, created_at, last_login_at, cash
			FROM accounts
			WHERE LOWER(login) = LOWER(${login})
			LIMIT 1
		`;
		return rows[0] ? rowToAccount(rows[0]) : null;
	}

	async findByEmail(email: string): Promise<Account | null> {
		await ensureSchema();
		const { rows } = await sql<PgRow>`
			SELECT id, login, password_hash, email, social_id, status, created_at, last_login_at, cash
			FROM accounts
			WHERE LOWER(email) = LOWER(${email})
			LIMIT 1
		`;
		return rows[0] ? rowToAccount(rows[0]) : null;
	}

	async create(input: Omit<Account, "id" | "createdAt">): Promise<Account> {
		await ensureSchema();

		// Pre-check uniqueness for friendlier errors
		const existingLogin = await this.findByLogin(input.login);
		if (existingLogin) throw new Error("DUPLICATE_LOGIN");
		const existingEmail = await this.findByEmail(input.email);
		if (existingEmail) throw new Error("DUPLICATE_EMAIL");

		const { rows } = await sql<PgRow>`
			INSERT INTO accounts (login, password_hash, email, social_id, status, cash)
			VALUES (
				${input.login},
				${input.passwordHash},
				${input.email},
				${input.socialId ?? null},
				${input.status},
				${input.cash}
			)
			RETURNING id, login, password_hash, email, social_id, status, created_at, last_login_at, cash
		`;
		return rowToAccount(rows[0]);
	}

	async touchLogin(id: number): Promise<void> {
		await ensureSchema();
		await sql`UPDATE accounts SET last_login_at = NOW() WHERE id = ${id}`;
	}

	async list(): Promise<Account[]> {
		await ensureSchema();
		const { rows } = await sql<PgRow>`
			SELECT id, login, password_hash, email, social_id, status, created_at, last_login_at, cash
			FROM accounts
			ORDER BY created_at DESC
			LIMIT 500
		`;
		return rows.map(rowToAccount);
	}

	async delete(id: number): Promise<void> {
		await ensureSchema();
		await sql`DELETE FROM accounts WHERE id = ${id}`;
	}

	async update(id: number, patch: Partial<Account>): Promise<void> {
		await ensureSchema();
		// Build dynamic update — only allow whitelisted columns
		if (patch.email !== undefined) {
			await sql`UPDATE accounts SET email = ${patch.email} WHERE id = ${id}`;
		}
		if (patch.passwordHash !== undefined) {
			await sql`UPDATE accounts SET password_hash = ${patch.passwordHash} WHERE id = ${id}`;
		}
		if (patch.status !== undefined) {
			await sql`UPDATE accounts SET status = ${patch.status} WHERE id = ${id}`;
		}
		if (patch.cash !== undefined) {
			await sql`UPDATE accounts SET cash = ${patch.cash} WHERE id = ${id}`;
		}
		if (patch.socialId !== undefined) {
			await sql`UPDATE accounts SET social_id = ${patch.socialId} WHERE id = ${id}`;
		}
	}
}
