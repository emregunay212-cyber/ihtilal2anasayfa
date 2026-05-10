import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

/** Hash a plaintext password using bcrypt. Async. */
export async function hashPassword(plain: string): Promise<string> {
	return bcrypt.hash(plain, SALT_ROUNDS);
}

/** Verify a plaintext password against a bcrypt hash. */
export async function verifyPassword(
	plain: string,
	hash: string,
): Promise<boolean> {
	try {
		return await bcrypt.compare(plain, hash);
	} catch {
		return false;
	}
}

/**
 * Validate username format — Metin2 standard.
 * Lowercase letters, digits, underscores. 4-16 chars.
 */
export function isValidLogin(login: string): boolean {
	return /^[a-z0-9_]{4,16}$/.test(login);
}

/** Validate email format (basic). */
export function isValidEmail(email: string): boolean {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Validate password strength — min 6 chars. */
export function isValidPassword(password: string): boolean {
	return password.length >= 6 && password.length <= 64;
}
