import { getDB } from "../../DB/connection.db.js";


// 1) create books collection with validator
export async function createBooksCollection() {
  const db = getDB();

  try {
    await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: { bsonType: "string", minLength: 1 }
          }
        }
      }
    });

    return { ok: 1 };

  } catch (err) {
    // collection already exists → ignore
    if (err.codeName === "NamespaceExists") {
      return { ok: 1, message: "books already exists" };
    }
    throw err;
  }
}


// 2) implicit authors
export async function createAuthorsImplicit(authorDoc) {
  const db = getDB();

  const result = await db.collection("authors").insertOne(authorDoc);

  return {
    acknowledged: result.acknowledged,
    insertedId: result.insertedId
  };
}


// 3) capped logs
export async function createLogsCapped() {
  const db = getDB();

  try {
    await db.createCollection("logs", {
      capped: true,
      size: 1024 * 1024
    });

    return { ok: 1 };

  } catch (err) {
    if (err.codeName === "NamespaceExists") {
      return { ok: 1, message: "logs already exists" };
    }
    throw err;
  }
}


// 4) create index
export async function createBooksTitleIndex() {
  const db = getDB();

  const name = await db.collection("books").createIndex({ title: 1 });

  return { index: name };
}
