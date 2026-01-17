import { AspectRatio } from "@/components/ui/aspect-ratio"
import { useState } from "react"
import { useParams } from "react-router-dom"
import { MenuItem as menuItemType } from "@/types"
import { UserFormData } from "@/forms/user-profile-form/UserProfileForm"
import { useGetKitchen } from "@/api/KitchenApi"
import KitchenInfo from "@/components/KitchenInfo"
import MenuItem from "@/components/MenuItem"
import { Card, CardFooter } from "@/components/ui/card"
import OrderSummary from "@/components/OrderSummary"
import CheckoutButton from "@/components/CheckoutButton"
import { useCreateCheckoutSession } from "@/api/OrderApi"

export type CartItem = {
  _id: string
  name: string
  price: number
  quantity: number
}

const DetailPage = () => {
  const { kitchenId } = useParams()
  const { kitchen, isLoading } = useGetKitchen(kitchenId)

  const { createCheckoutSession, isLoading: isCheckoutLoading } = useCreateCheckoutSession()

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const storedCartItems = sessionStorage.getItem(`cartItems-${kitchenId}`)

    return storedCartItems ? JSON.parse(storedCartItems) : []
  })

  const addToCart = (menuItem: menuItemType) => {
    setCartItems((prevCartItem) => {
      // if the item already exist in the cart
      const existingCartItem = prevCartItem.find(
        (cartItem) => cartItem._id === menuItem._id
      )

      // if item is in cart, update the quantity
      let updatedCartItems

      if (existingCartItem) {
        updatedCartItems = prevCartItem.map((cartItem) =>
          cartItem._id === menuItem._id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      } else {
        updatedCartItems = [
          ...prevCartItem,
          {
            _id: menuItem._id,
            name: menuItem.name,
            price: parseFloat(menuItem.price.toString()),
            quantity: 1,
          },
        ]
      }

      sessionStorage.setItem(
        `cartItems-${kitchenId}`,
        JSON.stringify(updatedCartItems)
      )

      return updatedCartItems
    })
  }

  const removeFromCart = (cartItem: CartItem) => {
    setCartItems((prevCartItems) => {
      const updatedCartItems = prevCartItems.filter(
        (item) => cartItem._id !== item._id
      )

      sessionStorage.setItem(
        `cartItems-${kitchenId}`,
        JSON.stringify(updatedCartItems)
      )

      return updatedCartItems
    })
  }

  const onCheckout = async (userFormData: UserFormData) => {
    if (!kitchen) {
      return
    }

    const checkoutData = {
      cartItems: cartItems.map((cartItem) => ({
        menuItemId: cartItem._id,
        name: cartItem.name,
        quantity: cartItem.quantity.toString(),
      })),

      kitchenId: kitchen._id,

      deliveryDetails: {
        name: userFormData.name,
        address: userFormData.address,
        city: userFormData.city,
        email: userFormData.email as string,
      },
    }

    const data = await createCheckoutSession(checkoutData)

    window.location.href = data.url
  }

  if (isLoading || !kitchen) {
    return <span>Loading...</span>
  }

  return (
    <div className="flex flex-col gap-10">
      <AspectRatio ratio={16 / 5}>
        <img
          src={kitchen.imageUrl}
          alt=""
          className="rounded-md object-cover h-full w-full"
        />
      </AspectRatio>

      <div className="grid grid-cols-1 md:grid-cols-[4fr_2fr] gap-5 md:px-32">
        <div className="flex flex-col gap-4">
          <KitchenInfo kitchen={kitchen} />

          <span className="text-2xl font-bold tracking-tight">Menu</span>

          {kitchen.menuItems.map((menuItem) => (
            <MenuItem
              menuItem={menuItem}
              addToCart={() => addToCart(menuItem)}
            />
          ))}
        </div>

        <div>
          <Card>
            <OrderSummary
              kitchen={kitchen}
              cartItems={cartItems}
              removeFromCart={removeFromCart}
            />

            <CardFooter>
              <CheckoutButton
                disabled={cartItems.length === 0}
                onCheckout={onCheckout}
                isLoading={isCheckoutLoading}
              />
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default DetailPage
