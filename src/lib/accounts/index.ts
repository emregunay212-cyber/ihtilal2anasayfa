import { FileAccountStore } from "./file-store";
import { MySQLAccountStore } from "./mysql-store";
import type { AccountAdapter } from "./types";

let cached: AccountAdapter | null = null;

/**
 * Get the configured account adapter.
 * Default: FileAccountStore (JSON file in /data/accounts.json).
 * Set ACCOUNT_STORAGE=mysql in env to use MySQL/Metin2 adapter.
 */
export function getAccountStore(): AccountAdapter {
	if (cached) return cached;

	const driver = process.env.ACCOUNT_STORAGE?.toLowerCase() ?? "file";

	switch (driver) {
		case "mysql":
			cached = new MySQLAccountStore();
			break;
		case "file":
		default:
			cached = new FileAccountStore();
			break;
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
