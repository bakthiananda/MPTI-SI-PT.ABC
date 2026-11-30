import { drizzle } from 'drizzle-orm/node-sqlite';
import { DatabaseSync } from 'node:sqlite';
import 'dotenv/config';

const sqlite = new DatabaseSync(process.env.DB_FILE_NAME!);
const db = drizzle({client: sqlite});

export default db;
