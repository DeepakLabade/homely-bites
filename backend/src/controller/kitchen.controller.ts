import { NextFunction, Request, RequestHandler, Response } from "express";
import Kitchen from "../models/chef.model";

const asyncHandler = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>): RequestHandler =>
    (req, res, next) => {
      fn(req, res, next).catch(next);
}

export const searchKitchen = asyncHandler(async(req: Request, res: Response) => {
    try {
        const city = req.params.city
    
        const searchQuery = (req.query.searchQuery as string) || ""
        const sortOption = (req.query.sortOption as string) || "lastUpdated"
    
        let query: any = {}
    
        query["city"] = new RegExp(city, "i")
    
        const cityCheck = await Kitchen.countDocuments(query)
    
        if (cityCheck === 0) {
          return res.status(404).json({
            data: []
          })
        }
    
        if (searchQuery) {
          const searchRegex = new RegExp(searchQuery, "i")
    
          query["$or"] = [
            { kitchenName: searchRegex },
          ]
        }
    
    
        const kitchen = await Kitchen.find(query)
          .sort({ [sortOption]: 1 }).lean()
    
        const total = await Kitchen.countDocuments(query)
    
        const response = {
          data: kitchen,
        }
    
        res.json(response)
      } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal Server Error" })
      }
})

export const getKitchen = asyncHandler(async (req: Request, res: Response) => {
  try {
    const kitchenId = req.params.kitchenId

    const kitchen = await Kitchen.findById(kitchenId)

    if (!kitchen) {
      return res.status(404).json({ message: "kitchen not found" })
    }

    res.json(kitchen)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Internal Server Error" })
  }
})