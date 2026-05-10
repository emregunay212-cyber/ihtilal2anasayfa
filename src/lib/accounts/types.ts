/**
 * Account types — shared between adapters.
 * Designed to be compatible with Metin2 `account.account` table schema.
 */

export interface Account {
	/** Auto-increment id from database */
	id: number;
	/** Unique username (Metin2: login) */
	login: string;
	/** Hashed password (bcrypt for website, will be migrated to Metin2 format) */
	passwordHash: string;
	/** Email address */
	email: string;
	/** Social ID (security question answer in Metin2) */
	socialId?: string;
	/** Account status: 'OK' | 'BLOCK' | 'SUSPECT' (Metin2 standard) */
	status: "OK" | "BLOCK" | "SUSPECT";
	/** ISO timestamp */
	createdAt: string;
	/** Last login ISO timestamp */
	lastLoginAt?: string;
	/** Player coins / cash points (Metin2: cash) */
	cash: number;
}

/** Public-safe Account data (no password hash) */
export type PublicAccount = Omit<Account, "passwordHash">;

export interface RegisterInput {
	login: string;
	password: string;
	email: string;
	socialId?: string;
}

export interface LoginResult {
	ok: boolean;
	error?: string;
	account?: PublicAccount;
}

/** Adapter interface — file or MySQL implementations satisfy this. */
export interface AccountAdapter {
	/** Find account by login (username). Returns null if not found. */
	findByLogin(login: string): Promise<Account | null>;
	/** Find account by email. Returns null if not found. */
	findByEmail(email: string): Promise<Account | null>;
	/** Create new account. Throws if login or email already exists. */
	create(input: Omit<Account, "id" | "createdAt">): Promise<Account>;
	/** Update lastLoginAt for an account. */
	touchLogin(id: number): Promise<void>;
	/** List all accounts (admin use only). */
	list(): Promise<Account[]>;
	/** Delete an account by id. */
	delete(id: number): Promise<void>;
	/** Update account fields. */
	update(id: number, patch: Partial<Account>): Promise<void>;
}

export function toPublic(acc: Account): PublicAccount {
	const result: PublicAccount = {
		id: acc.id,
		login: acc.login,
		email: acc.email,
		status: acc.status,
		createdAt: acc.createdAt,
		cash: acc.cash,
	};
	if (acc.socialId !== undefined) result.socialId = acc.socialId;
	if (acc.lastLoginAt !== undefined) result.lastLoginAt = acc.lastLoginAt;
	return result;
}
