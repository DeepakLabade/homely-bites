import express from "express";
import {param} from "express-validator"
import { getKitchen, searchKitchen } from "../controller/kitchen.controller";
import { getMyKitchen } from "../controller/myKitchen.controller";

const router = express.Router()

router.get("/:kitchenId", param("kitchenId").isString().trim().notEmpty().withMessage("kitchen id parameter must be a valid string"), getKitchen)

router.get("/search/:city", param("city").isString().trim().notEmpty().withMessage("City parameter must be a valid string"), searchKitchen)




export default router