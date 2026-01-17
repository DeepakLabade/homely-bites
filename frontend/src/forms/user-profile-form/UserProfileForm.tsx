import LoadingButton from "@/components/LoadingButton"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { User } from "@/types"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useReducer } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const formSchema = z.object({
    email: z.string().optional(),
    name: z.string().min(1, "name is required"),
    address: z.string().min(1, "address is required"),
    city: z.string().min(1, "city is required")
})

export type UserFormData = z.infer<typeof formSchema>

type props = {
    currentUser: User
    onSave: (userProfileData: UserFormData) => void
    isLoading: boolean
    title?: string
    buttonText?: string
}

const UserProfileForm = ({onSave, isLoading, currentUser, title="User Profile", buttonText="Submit"}: props) => {
    const form = useForm<UserFormData>({
        resolver: zodResolver(formSchema),
        defaultValues: currentUser
    })

    useEffect(() => {
        form.reset(currentUser)
    }, [currentUser, form])

  return (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSave)} className="space-y-4 bg-gray-50 rounded md:p-10">
            <div>
                <h2 className="text-2xl font-bold text-slate-700">{title}</h2>
                <FormDescription>View and update your profile information here</FormDescription>
            </div>
            <FormField control={form.control} name="email" render={({field}) => (
                <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                        <Input {...field} disabled className="bg-white rounded"/>
                    </FormControl>
                </FormItem>
            )} /> 

            <FormField control={form.control} name="name" render={({field}) => (
                <FormItem>
                    <FormLabel>User Name</FormLabel>
                    <FormControl>
                        <Input {...field} className="bg-white rounded"/>
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )} /> 

            <div className="flex flex-col md:flex-row gap-4">
            <FormField control={form.control} name="address" render={({field}) => (
                <FormItem className="flex-1">
                    <FormLabel>address</FormLabel>
                    <FormControl>
                        <Input {...field} className="bg-white rounded"/>
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )} /> 

            <FormField control={form.control} name="city" render={({field}) => (
                <FormItem className="flex-1"> 
                    <FormLabel>City</FormLabel>
                    <FormControl>
                        <Input {...field} className="bg-white rounded"/>
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )} /> 
            </div>

            {isLoading ? (<LoadingButton />) : <Button type="submit" className="bg-red-500 rounded hover:bg-black hover:text-white">{buttonText}</Button>} 
            
             </form>
    </Form>
  )
}

export default UserProfileForm
