import { Router } from "express";
import { profile, allUsers } from "./user.service.js";
const router=Router()

router.get("/", async (req, res, next) => {
    const result = await allUsers(req.body)
    return res.status(200).json({ message: "Done", result })
})

router.get("/:userId", async (req, res, next) => {
    const result = await profile(req.params.userId)
    return res.status(200).json({ message: "profile", result })
})

export default router