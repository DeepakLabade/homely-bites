import { NextFunction, Request, RequestHandler, Response } from "express"
import Stripe from "stripe"
import Kitchen, { MenuItemType } from "../models/chef.model"
import Order from "../models/order.model"

// const STRIPE = new Stripe(process.env.STRIPE_API_KEY as string)
// const FRONTEND_URL = process.env.FRONTEND_URL as string
// const STRIPE_ENDPOINT_SECRET = process.env.STRIPE_WEBHOOK_SECRET as string

const asyncHandler = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>): RequestHandler =>
  (req, res, next) => {
    fn(req, res, next).catch(next);
}

type CheckoutSessionRequest = {
  cartItems: {
    menuItemId: string
    name: string
    quantity: string
  }[]

  deliveryDetails: {
    email: string
    name: string
    address: string
    city: string
  }

  kitchenId: string
}

export const createCheckoutSession = asyncHandler(async (req: Request, res: Response) => {
  try {
    const checkoutSessionRequest: CheckoutSessionRequest = req.body

    const kitchen = await Kitchen.findById(
      checkoutSessionRequest.kitchenId
    )

    if (!kitchen) {
      throw new Error("kitchen not found")
    }

    const newOrder = new Order({
      kitchen: kitchen,
      user: req.userId,
      status: "placed",
      deliveryDetails: checkoutSessionRequest.deliveryDetails,
      cartItems: checkoutSessionRequest.cartItems,
      createdAt: new Date(),
    })

    const lineItems = createLineItems(
      checkoutSessionRequest,
      // Kitchen.menuItems
    )

    // const session = await createSession(
    //   lineItems,
    //   newOrder._id.toString(),
    //   Kitchen._id.toString()
    // )

    // if (!session.url) {
    //   return res
    //     .status(500)
    //     .json({ message: "Error in creating stripe session" })
    // }

    await newOrder.save()

    // res.json({ url: session.url })
  } catch (error: any) {
    console.log(error)
    res.status(500).json({ message: error.raw.message })
  }
})

const createLineItems = (
  checkoutSessionRequest: CheckoutSessionRequest,
  // menuItems: MenuItemType[]
) => {
  // get each menu item price
  // convert to stripe line item

  const lineItems = checkoutSessionRequest.cartItems.map((cartItem) => {
    // const menuItem = menuItems.find(
    //   (item) => item._id.toString() === cartItem.menuItemId.toString()
    // )

    // if (!menuItem) {
    //   throw new Error(`Menu item not found: ${cartItem.menuItemId}`)
    // }

    const line_item: Stripe.Checkout.SessionCreateParams.LineItem = {
      price_data: {
        currency: "inr",
        // unit_amount: menuItem.price,
        // product_data: {
        //   name: menuItem.name,
        // },
      },

      quantity: parseInt(cartItem.quantity),
    }

    return line_item
  })

  return lineItems
}

const createSession = async (
  lineItems: Stripe.Checkout.SessionCreateParams.LineItem[],
  orderId: string,
  restaurantId: string
) => {
  // const sessionData = await STRIPE.checkout.sessions.create({
  //   line_items: lineItems,
  //   shipping_options: [
  //     {
  //       shipping_rate_data: {
  //         display_name: "Delivery",
  //         type: "fixed_amount",
  //         fixed_amount: {
  //           currency: "inr",
  //         },
  //       },
  //     },
  //   ],
  //   mode: "payment",
  //   metadata: {
  //     orderId,
  //     kitchenId,
  //   },
  //   success_url: `${FRONTEND_URL}/order-status?success=true`,
  //   cancel_url: `${FRONTEND_URL}/detail/${kitchenId}?cancelled=true`,
  // })

  // return sessionData
}

export const stripeWebhookHandler = asyncHandler(async (req: Request, res: Response) => {
  let event

  try {
    const sig = req.headers["stripe-signature"]

    // event = STRIPE.webhooks.constructEvent(
    //   req.body,
    //   sig as string,
    //   STRIPE_ENDPOINT_SECRET
    // )
  } catch (error: any) {
    console.log(error)
    return res.status(400).send(`Webhook error: ${error.message}`)
  }
 
  // if (event.type === "checkout.session.completed") {
  //   const order = await Order.findById(event.data.object.metadata?.orderId)

  //   if (!order) {
  //     return res.status(401).json({ message: "Order not found" })
  //   }

  //   order.totalAmount = event.data.object.amount_total
  //   order.status = "paid"

  //   await order.save()
  // }

  res.status(200).send()
})

export const getMyOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .populate("kitchen")
      .populate("user")

    res.json(orders)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Internal Server Error" })
  }
}
