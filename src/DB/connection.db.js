import { MongoClient } from "mongodb";
import { DB_NAME, DB_URI } from "../../config/config.service.js";
let client;
let db;

export async function connectDB() {

    if (db) return db;

    client = new MongoClient(DB_URI);
    await client.connect();
    db = client.db(DB_NAME);

    console.log(`MongoDB connected: ${DB_URI} / ${DB_NAME}`);
    return db;
}

export function getDB() {
    if (!db) throw new Error("DB not connected. Call connectDB() first.");
    return db;
}