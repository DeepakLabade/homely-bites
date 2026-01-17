import express from "express"
import { createCurrentUser, getCurrentUser, updateCurrentUser } from "../controller/myUser.controller"
import { jwtCheck, jwtDecode } from "../middleware/auth"

const router = express.Router()

router.get("/", jwtCheck, jwtDecode, getCurrentUser)

router.post("/", jwtCheck, createCurrentUser)

router.put("/", jwtCheck, jwtDecode, updateCurrentUser)

export default router