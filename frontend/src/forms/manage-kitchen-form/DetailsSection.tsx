import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useFormContext } from "react-hook-form"

const DetailsSection = () => {
  const {control} = useFormContext()

  return (
    <div className="space-y-2">
      <div>
        <h2 className="text-2xl font-bold">Kitchen Details</h2>

        <FormDescription>
          Enter the details about your Homemade Kitchen
        </FormDescription>
      </div>

      <FormField control={control} name="kitchenName" render={({field}) => (
        <FormItem>
          <FormLabel>Kitchen Name</FormLabel>
          <FormControl>
            <Input {...field} className="bg-white rounded" />
          </FormControl>
          <FormMessage />
        </FormItem>
      )} />

      <div className="flex gap-4">
      <FormField control={control} name="address" render={({field}) => (
        <FormItem className="flex-1">
          <FormLabel>address</FormLabel>
          <FormControl>
            <Input {...field} className="bg-white rounded" />
          </FormControl>
          <FormMessage />
        </FormItem>
      )} />

      <FormField control={control} name="city" render={({field}) => (
        <FormItem className="flex-1">
          <FormLabel>city</FormLabel>
          <FormControl>
            <Input {...field} className="bg-white rounded" />
          </FormControl>
          <FormMessage />
        </FormItem>
      )} />
      </div>

      <FormField control={control} name="averageTime" render={({field}) => (
        <FormItem className="max-w-[25%]">
          <FormLabel>Average Time To Deliver food</FormLabel>
          <FormControl>
            <Input {...field} className="bg-white rounded" />
          </FormControl>
          <FormMessage />
        </FormItem>
      )} />
    </div>
  )
}

export default DetailsSection
