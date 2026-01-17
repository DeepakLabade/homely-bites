import { Kitchen, Order } from "@/types"
import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQuery } from "react-query"
import { toast } from "sonner"

const BASE_URL = import.meta.env.VITE_BASE_URL

export const useGetMyKitchen = () => {
    const {getAccessTokenSilently} = useAuth0()

    const getMyKitchenRequest = async(): Promise<Kitchen> => {
        const accessToken = await getAccessTokenSilently()

        const response = await fetch(`${BASE_URL}/api/my/kitchen`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        }
        )
        if(!response.ok) {
            throw new Error("Failed to get kitchen")
        }

        return response.json()
    }

    const {data: kitchen, isLoading} = useQuery("fetchMyKitchen", getMyKitchenRequest)

    return {kitchen, isLoading}
}

export const useCreateMyKitchen = () => {
     const {getAccessTokenSilently} = useAuth0()

     const createMyKitchen = async(kitchenFormData: FormData):Promise<Kitchen> => {
        const accessToken = await getAccessTokenSilently()

        const response = await fetch(`${BASE_URL}/api/my/kitchen`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`
            },
            body: kitchenFormData
        })

        if(!response.ok) {
            throw new Error("Failed to create kitchen")
        }

        return response.json()
     }

     const {mutate: createKitchen, isLoading, isSuccess, error} = useMutation(createMyKitchen)

     if(isSuccess) {
        toast.success("Kitchen creaeted successfully")
     }

     if(error){
        toast.error("Unable to create kitchen")
     }

     console.log(createKitchen);
     

     return {createKitchen, isLoading}
}

export const useUpdateMyKitchen = () => {
    const { getAccessTokenSilently } = useAuth0()
  
    const updateKitchenRequest = async (
      kitchenFormData: FormData
    ): Promise<Kitchen> => {
      const accessToken = await getAccessTokenSilently()
  
      const response = await fetch(`${BASE_URL}/api/my/kitchen`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: kitchenFormData,
      })
  
      if (!response.ok) {
        throw new Error("Failed to create kitchen")
      }
  
      return response.json()
    }
  
    const {
      mutate: updateKitchen,
      isLoading,
      error,
      isSuccess,
    } = useMutation(updateKitchenRequest)
  
    if (isSuccess) {
      toast.success("Kitchen Updated Successfully")
    }
  
    if (error) {
      toast.error("Unable to update Kitchen")
    }
    
  
    return { updateKitchen, isLoading }
  }

export const useGetMyKitchenOrders = () => {
    const { getAccessTokenSilently } = useAuth0()
  
    const getMyKitchenOrdersRequest = async (): Promise<Order[]> => {
      const accessToken = await getAccessTokenSilently()
  
      const response = await fetch(`${BASE_URL}/api/my/kitchen/order`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      })
  
      if (!response.ok) {
        throw new Error("Failed to fetch orders")
      }
  
      return response.json()
    }
  
    const { data: orders, isLoading } = useQuery(
      "fetchMyKitchenOrders",
      getMyKitchenOrdersRequest
  )
  
  return { orders, isLoading }
}
  
type UpdateOrderStatusRequest = {
    orderId: string
    status: string
} 

export const useUpdateMyKitchenOrder = () => {
  const { getAccessTokenSilently } = useAuth0()

  const updateMyKitchenOrder = async (
    updateOrderStatusRequest: UpdateOrderStatusRequest
  ) => {
    const accessToken = await getAccessTokenSilently()

    const response = await fetch(
      `${BASE_URL}/api/my/kitchen/order/${updateOrderStatusRequest.orderId}/status`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: updateOrderStatusRequest.status }),
      }
    )

    if (!response.ok) {
      throw new Error("Failed to update status")
    }

    return response.json()
  }

  const {
    mutateAsync: updatekitchenStatus,
    isLoading,
    isError,
    isSuccess,
    reset,
  } = useMutation(updateMyKitchenOrder)

  if (isSuccess) {
    toast.success("Order status updated successfully!")
  }

  if (isError) {
    toast.error("Unable to update order")
    reset()
  }

  return { updatekitchenStatus, isLoading }
}