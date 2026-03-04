import { Router } from "express";
import {
  createBooksCollection,
  createAuthorsImplicit,
  createLogsCapped,
  createBooksTitleIndex,
} from "./collection.service.js";

const router = Router();

// 1) explicit books with validator
router.post("/books", async (req, res, next) => {
  try {
    const result = await createBooksCollection();
    return res.status(201).json(result);
  } catch (e) {
    return next(e);
  }
});

// 2) implicit authors (insert creates collection)
router.post("/authors", async (req, res, next) => {
  try {
    const result = await createAuthorsImplicit(req.body);
    return res.status(201).json(result);
  } catch (e) {
    return next(e);
  }
});

// 3) capped logs 1MB
router.post("/logs/capped", async (req, res, next) => {
  try {
    const result = await createLogsCapped();
    return res.status(201).json(result);
  } catch (e) {
    return next(e);
  }
});

// 4) index on books.title
router.post("/books/index", async (req, res, next) => {
  try {
    const result = await createBooksTitleIndex();
    return res.status(201).json(result);
  } catch (e) {
    return next(e);
  }
});

export default router;
