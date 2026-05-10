import { FileAccountStore } from "./file-store";
import { MySQLAccountStore } from "./mysql-store";
import { PostgresAccountStore } from "./postgres-store";
import type { AccountAdapter } from "./types";

let cached: AccountAdapter | null = null;

/**
 * Get the configured account adapter.
 *
 * Priority:
 *   1. ACCOUNT_STORAGE env var (explicit override)
 *   2. POSTGRES_URL env var (Vercel Postgres auto-detect)
 *   3. FileAccountStore (default — JSON file at /data/accounts.json)
 */
export function getAccountStore(): AccountAdapter {
	if (cached) return cached;

	const driver = process.env.ACCOUNT_STORAGE?.toLowerCase();

	if (driver === "mysql") {
		cached = new MySQLAccountStore();
	} else if (driver === "postgres") {
		cached = new PostgresAccountStore();
	} else if (driver === "file") {
		cached = new FileAccountStore();
	} else if (process.env.POSTGRES_URL) {
		// Auto-detect Vercel Postgres
		cached = new PostgresAccountStore();
	} else {
		cached = new FileAccountStore();
	}

	return cached;
}

export type {
	Account,
	PublicAccount,
	AccountAdapter,
	RegisterInput,
	LoginResult,
} from "./types";
export { toPublic } from "./types";
export {
	hashPassword,
	verifyPassword,
	isValidLogin,
	isValidEmail,
	isValidPassword,
} from "./crypto";
