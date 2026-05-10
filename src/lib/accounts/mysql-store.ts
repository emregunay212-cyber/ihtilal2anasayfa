/**
 * MySQL adapter — connects to Metin2 server's `account` database.
 *
 * SCHEMA (typical Metin2 account.account table):
 *   id          INT AUTO_INCREMENT PRIMARY KEY
 *   login       VARCHAR(30) UNIQUE
 *   password    VARCHAR(60)        // bcrypt or Metin2 PASSWORD()
 *   email       VARCHAR(128)
 *   social_id   VARCHAR(7)
 *   status      ENUM('OK','BLOCK','SUSPECT')
 *   create_time DATETIME
 *   last_play   DATETIME
 *   cash        INT DEFAULT 0
 *
 * USAGE:
 *   Set env vars:
 *     ACCOUNT_STORAGE=mysql
 *     METIN2_DB_HOST=localhost
 *     METIN2_DB_PORT=3306
 *     METIN2_DB_USER=root
 *     METIN2_DB_PASSWORD=secret
 *     METIN2_DB_NAME=account
 *   Then `npm install mysql2`.
 *
 * NOTE: This file imports `mysql2` lazily so that builds work without it
 * installed. To enable, run `npm install mysql2` and uncomment the lines below.
 */

import type { Account, AccountAdapter } from "./types";

interface MySQLRow {
	id: number;
	login: string;
	password: string;
	email: string;
	social_id: string | null;
	status: "OK" | "BLOCK" | "SUSPECT";
	create_time: Date | string;
	last_play: Date | string | null;
	cash: number;
}

function rowToAccount(row: MySQLRow): Account {
	const result: Account = {
		id: row.id,
		login: row.login,
		passwordHash: row.password,
		email: row.email,
		status: row.status,
		createdAt:
			row.create_time instanceof Date
				? row.create_time.toISOString()
				: new Date(row.create_time).toISOString(),
		cash: row.cash ?? 0,
	};
	if (row.social_id) result.socialId = row.social_id;
	if (row.last_play) {
		result.lastLoginAt =
			row.last_play instanceof Date
				? row.last_play.toISOString()
				: new Date(row.last_play).toISOString();
	}
	return result;
}

export class MySQLAccountStore implements AccountAdapter {
	private async getPool(): Promise<unknown> {
		// LAZY IMPORT — only loaded when this adapter is actually used
		// Uncomment and `npm install mysql2` to enable:
		//
		// const mysql = await import("mysql2/promise");
		// return mysql.createPool({
		//   host: process.env.METIN2_DB_HOST,
		//   port: Number(process.env.METIN2_DB_PORT ?? 3306),
		//   user: process.env.METIN2_DB_USER,
		//   password: process.env.METIN2_DB_PASSWORD,
		//   database: process.env.METIN2_DB_NAME ?? "account",
		//   waitForConnections: true,
		//   connectionLimit: 10,
		// });

		throw new Error(
			"MySQLAccountStore: mysql2 not installed. Run `npm install mysql2` and " +
				"uncomment the lazy import in src/lib/accounts/mysql-store.ts",
		);
	}

	async findByLogin(login: string): Promise<Account | null> {
		// Implementation template (uncomment after mysql2 install):
		//
		// const pool = await this.getPool() as import("mysql2/promise").Pool;
		// const [rows] = await pool.execute<MySQLRow[]>(
		//   "SELECT id, login, password, email, social_id, status, create_time, last_play, cash " +
		//   "FROM account WHERE login = ? LIMIT 1",
		//   [login],
		// );
		// return rows[0] ? rowToAccount(rows[0]) : null;
		void login;
		await this.getPool();
		return null;
	}

	async findByEmail(email: string): Promise<Account | null> {
		// const pool = await this.getPool() as import("mysql2/promise").Pool;
		// const [rows] = await pool.execute<MySQLRow[]>(
		//   "SELECT id, login, password, email, social_id, status, create_time, last_play, cash " +
		//   "FROM account WHERE email = ? LIMIT 1",
		//   [email],
		// );
		// return rows[0] ? rowToAccount(rows[0]) : null;
		void email;
		await this.getPool();
		return null;
	}

	async create(input: Omit<Account, "id" | "createdAt">): Promise<Account> {
		// const pool = await this.getPool() as import("mysql2/promise").Pool;
		// const [result] = await pool.execute<import("mysql2").ResultSetHeader>(
		//   "INSERT INTO account (login, password, email, social_id, status, create_time, cash) " +
		//   "VALUES (?, ?, ?, ?, ?, NOW(), ?)",
		//   [input.login, input.passwordHash, input.email, input.socialId ?? "", input.status, input.cash],
		// );
		// return {
		//   ...input,
		//   id: result.insertId,
		//   createdAt: new Date().toISOString(),
		// };
		void input;
		await this.getPool();
		throw new Error("Not implemented — see comments");
	}

	async touchLogin(id: number): Promise<void> {
		// const pool = await this.getPool() as import("mysql2/promise").Pool;
		// await pool.execute("UPDATE account SET last_play = NOW() WHERE id = ?", [id]);
		void id;
		await this.getPool();
	}

	async list(): Promise<Account[]> {
		// const pool = await this.getPool() as import("mysql2/promise").Pool;
		// const [rows] = await pool.execute<MySQLRow[]>(
		//   "SELECT id, login, password, email, social_id, status, create_time, last_play, cash " +
		//   "FROM account ORDER BY create_time DESC LIMIT 500"
		// );
		// return rows.map(rowToAccount);
		await this.getPool();
		return [];
	}

	async delete(id: number): Promise<void> {
		// const pool = await this.getPool() as import("mysql2/promise").Pool;
		// await pool.execute("DELETE FROM account WHERE id = ?", [id]);
		void id;
		await this.getPool();
	}

	async update(id: number, patch: Partial<Account>): Promise<void> {
		// Build dynamic UPDATE...
		void id;
		void patch;
		await this.getPool();
	}
}

// Helper to silence unused warning while template is commented
export const _rowToAccount = rowToAccount;
