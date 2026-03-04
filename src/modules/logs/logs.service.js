import { ObjectId } from "mongodb";
import { getDB} from "../../DB/connection.db.js";

export async function insertLog(doc) {
  const db = getDB();

  // if client sends book_id as string => convert
  if (doc.book_id && typeof doc.book_id === "string") {
    doc.book_id = new ObjectId(doc.book_id);
  }

  const result = await db.collection("logs").insertOne(doc);
  return { acknowledged: result.acknowledged, insertedId: result.insertedId };
}
