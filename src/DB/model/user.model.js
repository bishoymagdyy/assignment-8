import { connectDB } from "../connection.db.js";

export const users = [];

const database = await connectDB();
export const UserModel = await database.createCollection("Users");