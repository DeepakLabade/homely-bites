export type User = {
    _id: string
    auth0Id: string
    email: string
    name: string
    address: string
    city: string
}

export type MenuItem = {
    _id: string
    name: string
    price: number
}

export type Kitchen = {
    _id: string
    user: string
    kitchenName: string
    address: string
    city: string
    averageTime: number
    menuItems: MenuItem[]
    imageUrl: string
    lastUpdated: string
}

export type OrderStatus =
  | "placed"
  | "paid"
  | "inProgress"
  | "outForDelivery"
  | "delivered"
  

export type KitchenSearchResponse = {
    data: Kitchen[] //-8:52
}

export type Order = {
    _id: string
    kitchen: Kitchen
    user: User
    cartItems: {
      menuItemId: string
      name: string
      quantity: string
    }[]
    deliveryDetails: {
      name: string
      address: string
      city: string
      email: string
    }
    totalAmount: number
    status: OrderStatus
    createdAt: string
    restaurantId: string
  }
  