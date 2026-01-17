import { Form } from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import DetailsSection from "./DetailsSection"
import MenuSection from "./MenuSection"
import ImageSection from "./ImageSection"
import LoadingButton from "@/components/LoadingButton"
import { Button } from "@/components/ui/button"
import { Kitchen } from "@/types"
import { useEffect } from "react"

const formSchema = z.object({
    kitchenName: z.string({
        required_error: "kitchen name is required"
    }),
    address: z.string({
        required_error: "address is required"
    }),
    city: z.string({
        required_error: "city is required",
    }),
    averageTime: z.coerce.number({
        required_error: "averageTime is required",
        invalid_type_error: "must be a valid number"
    }),
    menuItems: z.array(z.object({
        name: z.string().min(1, "name is required"),
        price: z.coerce.number().min(0, "price is required"),
    })),
    imageUrl: z.union([
        z.instanceof(File, { message: "Image must be a File" }),
        z.string().url({ message: "Image URL must be a valid URL" })
      ]).optional(),
  })

type KitchenFormData = z.infer<typeof formSchema>

type props = {
    onSave: (KitchenFormData: FormData) => void
    isLoading: boolean
    kitchen?: Kitchen
}

const ManageKitchenForm = ({onSave, isLoading, kitchen}: props) => {
    const form = useForm<KitchenFormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            menuItems: [{name: "", price: 99}]
        },
    })

    useEffect(() => {
        if(!kitchen) {
            return 
        }

        const menuItemFormatted = kitchen.menuItems.map((item) => ({
            ...item,
            price: parseInt(item.price.toString()),
          }))

        const updatedKitchen = {
            ...kitchen,
            menuItems: menuItemFormatted
        }

        form.reset(updatedKitchen)
        
    }, [form, kitchen])

    const onSubmit = (formDataJson: KitchenFormData) => {
        const formData = new FormData();

    formData.append("kitchenName", formDataJson.kitchenName);
    formData.append("address", formDataJson.address);
    formData.append("city", formDataJson.city);
    formData.append("averageTime", formDataJson.averageTime.toString());

    formDataJson.menuItems.forEach((menuItem, index) => {
        formData.append(`menuItems[${index}][name]`, menuItem.name);
        formData.append(`menuItems[${index}][price]`, menuItem.price.toString()); // Confirm backend handles this correctly
    });

    if (formDataJson.imageUrl instanceof File) {
        formData.append("imageUrl", formDataJson.imageUrl); // Appending as a file
    } else if (typeof formDataJson.imageUrl === "string") {
        formData.append("imageUrl", formDataJson.imageUrl); // Appending as a string URL
    }

    onSave(formData);

    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 bg-gray-50 p-10 rounded">
                <DetailsSection />

                <hr />

                <MenuSection />

                <hr />

                <ImageSection />

                {isLoading ? <LoadingButton/> : <Button type="submit">Submit</Button>}
            </form>
        </Form>
    )
}



export default ManageKitchenForm
