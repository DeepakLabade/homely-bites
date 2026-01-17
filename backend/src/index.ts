import express, {Request, Response} from "express"
import cors from "cors"
import "dotenv/config"
import mongoose from "mongoose"
import myUserRoute from "./routes/myUser.route"
import myKitchenRoute from "./routes/myKitchen.route"
import kitchenRoute from "./routes/kitchen.route"
import orderRoute from "./routes/order.route"
import {v2 as cloudinary} from "cloudinary"

mongoose
    .connect(process.env.mongo_URI as string)
    .then(() => console.log("connected to database"))
    .catch((err) => console.log(err))

    
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_kay: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    
    })
const app = express()

app.use(express.json())
app.use(cors())

app.get("/", async(req: Request, res: Response) => {
    res.json({message: "hello world"});
})

app.use("/api/user", myUserRoute)
app.use("/api/my/kitchen", myKitchenRoute)
app.use("/api/kitchen", kitchenRoute)
app.use("/api/order", orderRoute)

app.get("/demo", (req, res) => {
})

app.listen(8080, () => {
    console.log("runnning on localhost: 8080");
})