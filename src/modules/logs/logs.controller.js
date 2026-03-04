import { Router } from "express";
import { insertLog } from "./logs.service.js";

const router = Router();

// 7) insert new log
router.post("/", async (req, res, next) => {
  try {
    const result = await insertLog(req.body);
    return res.status(201).json(result);
  } catch (e) {
    return next(e);
  }
});

export default router;
