import { NextFunction, Request, RequestHandler, Response } from "express";
import kitchen from "../models/chef.model";
import cloudinary from "cloudinary"
import Kitchen from "../models/chef.model";
import mongoose from "mongoose";
import Order from "../models/order.model";
import { log } from "console";

const multer = require('multer');


const asyncHandler = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>): RequestHandler =>
    (req, res, next) => {
      fn(req, res, next).catch(next);
}

export const createMyKitchen = asyncHandler(async(req: Request, res: Response) => {
    try {
        const existingKitchen = await Kitchen.findOne({user: req.userId})

        if(existingKitchen) {
            return res.status(409).json({message: "user's kitchen is already exists"})
        }
        
        // const image = req.file as Express.Multer.File

        // const base64Image = Buffer.from(image.buffer).toString("base64")

        // const dataURI = `data:${image.mimetype};base64,${base64Image}`

        // const uploadResponse = await cloudinary.v2.uploader.upload(dataURI)

        const kitchen = new Kitchen(req.body)
        // kitchen.imageUrl = uploadResponse.url

        
        kitchen.user = new mongoose.Types.ObjectId(req.userId)
        kitchen.lastUpdated = new Date()

        console.log(kitchen);        

        await kitchen.save()

        res.status(201).send(kitchen)
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Internal Server Error"})
    }
})

export const getMyKitchenOrders = asyncHandler(async(req:Request, res: Response) => {
  try {
    // console.log(req.userId)

    const kitchen = await Kitchen.findOne({ user: req.userId })

    // console.log(kitchen);
    

    if (!kitchen) {
      return res.status(404).json({ message: "kitchen not found" })
    }

    const orders = await Order.find({ kitchen: kitchen._id })
      .populate("kitchen")
      .populate("user")

    res.json(orders)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Internal Server Error" })
  }
})

export const getMyKitchen = asyncHandler(async(req: Request, res: Response) => {
    try {
        const kitchen = await Kitchen.findOne({user: req.userId})

        if(!kitchen) {
            return res.status(404).json({message: "kitchen not found"})
        }

        res.json(kitchen)
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Internal Server Error"})
    }
})

export const updateOrderStatus = asyncHandler(async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params
    const { status } = req.body

    const order = await Order.findById(orderId)

    if (!order) {
      return res.status(404).json({ message: "Order not found!" })
    }

    const kitchen = await Kitchen.findById(order.kitchen)

    if (kitchen?.user?._id.toString() !== req.userId) {
      return res.status(401).send()
    }

    order.status = status

    await order.save()

    res.status(200).json(order)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Internal Server Error" })
  }
})

export const updateMyKitchen = asyncHandler(async (req: Request, res: Response) => {
    try {
      const kitchen = await Kitchen.findOne({ user: req.userId })
  
      if (!kitchen) {
        return res.status(404).json({ message: "Restaurant not found" })
      }
  
      kitchen.kitchenName = req.body.kitchenName
      kitchen.address = req.body.address
      kitchen.city = req.body.city
      kitchen.averageTime = req.body.averageTime
      kitchen.menuItems = req.body.menuItems
      kitchen.lastUpdated = new Date()
  
      if (req.file) {
        const imageUrl = await uploadImage(req.file as Express.Multer.File)
        kitchen.imageUrl = imageUrl
      }
  
      await kitchen.save()
  
      res.status(200).send(kitchen)
    } catch (error) {
      console.log(error)
      res.status(500).json({ message: "Internal Server Error" })
    }
  }) 

const uploadImage = async (file: Express.Multer.File) => {
    const image = file
  
    const base64Image = Buffer.from(image.buffer).toString("base64")
  
    const dataURI = `data:${image.mimetype};base64,${base64Image}`
  
    const uploadResponse = await cloudinary.v2.uploader.upload(dataURI)
  
    return uploadResponse.url
}
  