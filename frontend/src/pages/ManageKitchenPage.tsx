import { useCreateMyKitchen, useGetMyKitchen, useGetMyKitchenOrders, useUpdateMyKitchen } from "@/api/MyKitchenApi"
import OrderItemCard from "@/components/OrderItemCard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ManageKitchenForm from "@/forms/manage-kitchen-form/ManageKitchenForm"

const ManageKitchenPage = () => {
  const {createKitchen, isLoading: isCreateLoading} = useCreateMyKitchen()

  const {kitchen} = useGetMyKitchen()

  const {updateKitchen, isLoading: isUpdateLoading} = useUpdateMyKitchen()

  const {orders} = useGetMyKitchenOrders()

  const isEditing = !!kitchen
  
  return (
    <Tabs defaultValue="orders">
      <TabsList>
        <TabsTrigger value="orders">
          Orders
        </TabsTrigger>
        <TabsTrigger value="manage-Kitchen">
          Manage Kitchen
        </TabsTrigger>
      </TabsList>

      <TabsContent value="orders" className="space-y-5 bg-gray-50 p-10 rounded">
        <h2 className="text-2xl font-bold">{orders?.length} active orders</h2>

        {orders?.map((order) => (
        <OrderItemCard order={order} />
        )
        )}
      </TabsContent>

      <TabsContent value="manage-Kitchen">
        <ManageKitchenForm 
        kitchen = {kitchen}   
        onSave={isEditing ? updateKitchen : createKitchen} isLoading={isCreateLoading || isUpdateLoading} />
      </TabsContent>
    </Tabs>

  )
}

export default ManageKitchenPage
