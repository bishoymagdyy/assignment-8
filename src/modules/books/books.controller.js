import { Router } from "express";
import {
  insertBook,
  insertBooksBatch,
  updateFutureYear,
  findByTitle,
  findBetweenYears,
  findByGenre,
  skipLimitSorted,
  yearIsInteger,
  excludeGenres,
  deleteBeforeYear,
  aggregate1,
  aggregate2,
  aggregate3,
  aggregate4,
} from "./books.service.js";

const router = Router();

// 5) insert one book
router.post("/", async (req, res, next) => {
  try {
    const result = await insertBook(req.body);
    return res.status(201).json(result);
  } catch (e) {
    return next(e);
  }
});

// 6) insert many (>=3)
router.post("/batch", async (req, res, next) => {
  try {
    const result = await insertBooksBatch(req.body);
    return res.status(201).json(result);
  } catch (e) {
    return next(e);
  }
});

// 8) update Future year => 2022
router.patch("/:title", async (req, res, next) => {
  try {
    const result = await updateFutureYear(req.params.title);
    return res.status(200).json(result);
  } catch (e) {
    return next(e);
  }
});

// 9) find by title (query)
router.get("/title", async (req, res, next) => {
  try {
    const result = await findByTitle(req.query.title);
    return res.status(200).json(result);
  } catch (e) {
    return next(e);
  }
});

// 10) between years
router.get("/year", async (req, res, next) => {
  try {
    const from = Number(req.query.from);
    const to = Number(req.query.to);
    const result = await findBetweenYears(from, to);
    return res.status(200).json(result);
  } catch (e) {
    return next(e);
  }
});

// 11) genre includes
router.get("/genre", async (req, res, next) => {
  try {
    const result = await findByGenre(req.query.genre);
    return res.status(200).json(result);
  } catch (e) {
    return next(e);
  }
});

// 12) skip 2 limit 3 sort year desc
router.get("/skip-limit", async (req, res, next) => {
  try {
    const result = await skipLimitSorted();
    return res.status(200).json(result);
  } catch (e) {
    return next(e);
  }
});

// 13) year stored as integer
router.get("/year-integer", async (req, res, next) => {
  try {
    const result = await yearIsInteger();
    return res.status(200).json(result);
  } catch (e) {
    return next(e);
  }
});

// 14) exclude Horror + Science Fiction
router.get("/exclude-genres", async (req, res, next) => {
  try {
    const result = await excludeGenres();
    return res.status(200).json(result);
  } catch (e) {
    return next(e);
  }
});

// 15) delete before year (use DELETE)
router.delete("/before-year", async (req, res, next) => {
  try {
    const year = Number(req.query.year);
    const result = await deleteBeforeYear(year);
    return res.status(200).json(result);
  } catch (e) {
    return next(e);
  }
});

// 16..19 aggregations
router.get("/aggregate1", async (req, res, next) => {
  try { return res.status(200).json(await aggregate1()); } catch (e) { return next(e); }
});
router.get("/aggregate2", async (req, res, next) => {
  try { return res.status(200).json(await aggregate2()); } catch (e) { return next(e); }
});
router.get("/aggregate3", async (req, res, next) => {
  try { return res.status(200).json(await aggregate3()); } catch (e) { return next(e); }
});
router.get("/aggregate4", async (req, res, next) => {
  try { return res.status(200).json(await aggregate4()); } catch (e) { return next(e); }
});

export default router;
