import { ObjectId } from "mongodb";
import { getDB } from "../../DB/connection.db.js";

function booksCol() {
  return getDB().collection("books");
}

export async function insertBook(doc) {
  const result = await booksCol().insertOne(doc);
  return { acknowledged: result.acknowledged, insertedId: result.insertedId };
}

export async function insertBooksBatch(docs) {
  if (!Array.isArray(docs) || docs.length < 3) {
    return { message: "Send an array with at least 3 books" };
  }
  const result = await booksCol().insertMany(docs);
  return { acknowledged: result.acknowledged, insertedIds: result.insertedIds };
}

export async function updateFutureYear(title) {
  // assignment specifically says title “Future”
  const result = await booksCol().updateOne(
    { title },
    { $set: { year: 2022 } }
  );
  return {
    acknowledged: result.acknowledged,
    matchedCount: result.matchedCount,
    modifiedCount: result.modifiedCount,
  };
}

export async function findByTitle(title) {
  const doc = await booksCol().findOne({ title });
  return doc ?? {};
}

export async function findBetweenYears(from, to) {
  const docs = await booksCol()
    .find({ year: { $gte: from, $lte: to } })
    .toArray();
  return docs;
}

export async function findByGenre(genre) {
  const docs = await booksCol().find({ genres: genre }).toArray();
  return docs;
}

export async function skipLimitSorted() {
  const docs = await booksCol()
    .find({})
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray();
  return docs;
}

export async function yearIsInteger() {
  const docs = await booksCol().find({ year: { $type: "int" } }).toArray();
  return docs;
}

export async function excludeGenres() {
  const docs = await booksCol()
    .find({ genres: { $nin: ["Horror", "Science Fiction"] } })
    .toArray();
  return docs;
}

export async function deleteBeforeYear(year) {
  const result = await booksCol().deleteMany({ year: { $lt: year } });
  return { acknowledged: result.acknowledged, deletedCount: result.deletedCount };
}

// 16) match >2000 sort desc
export async function aggregate1() {
  return booksCol()
    .aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }])
    .toArray();
}

// 17) match >2000 project title/author/year
export async function aggregate2() {
  return booksCol()
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { _id: 0, title: 1, author: 1, year: 1 } },
    ])
    .toArray();
}

// 18) unwind genres
export async function aggregate3() {
  return booksCol()
    .aggregate([{ $unwind: "$genres" }])
    .toArray();
}

// 19) lookup with logs
export async function aggregate4() {
  const db = getDB();
  return db.collection("books").aggregate([
    {
      $lookup: {
        from: "logs",
        localField: "_id",
        foreignField: "book_id",
        as: "logs",
      },
    },
  ]).toArray();
}
