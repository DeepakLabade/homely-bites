import { FormDescription, FormField, FormItem } from "@/components/ui/form"
import { useFieldArray, useFormContext } from "react-hook-form"
import MenuItemInput from "./MenuItemInput"
import { Button } from "@/components/ui/button"

const MenuSection = () => {
    const {control} = useFormContext()

    const {fields, append, remove} = useFieldArray({
        control,
        name: "menuItems"
    }) 

  return (
    <div className="space-y-2"> 
      <div>
        <h2 className="text-2xl font-bold">Menu Details</h2>

        <FormDescription>
          Create Your Menu <br />Please provide a name and price for a Item
        </FormDescription>
      </div>

      <FormField control={control} name="menuItems" render={() => (
        <FormItem className="flex flex-col gap-2">
            {fields.map(((_, index) => (
                <MenuItemInput index={index} removeMenuItem={() => remove(index)} />
            )))}
        </FormItem>
    )} />

    <Button type="button" onClick={() => append({name: "", price: ""})} className="rounded bg-black text-white hover:text-black">Add menu Item</Button>
    </div>
  )
}

export default MenuSection
