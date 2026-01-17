import express from "express"
import { jwtCheck, jwtDecode } from "../middleware/auth"
import { createMyKitchen, getMyKitchen, getMyKitchenOrders, updateMyKitchen, updateOrderStatus } from "../controller/myKitchen.controller"
import multer from "multer"

const router = express.Router()

const storage = multer.memoryStorage()

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024,
    }
})

router.post("/", upload.single("imageFile"), jwtCheck, jwtDecode, createMyKitchen)

router.get("/", jwtCheck, jwtDecode, getMyKitchen)

router.put("/", upload.single("imageFile"), jwtCheck, jwtDecode, updateMyKitchen)

router.get("/order", jwtCheck, jwtDecode, getMyKitchenOrders)

router.patch("/order/:orderId/status", jwtCheck, jwtDecode, updateOrderStatus)

export default router