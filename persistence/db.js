import * as SQLite from 'expo-sqlite';

export async function getDB() {
    const db = await SQLite.openDatabaseAsync('ShopList.db');
    await db.execAsync(`
        PRAGMA journal_mode = 'wal';
        CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY NOT NULL,
            title TEXT NOT NULL
        );
    `);
    return db;
}