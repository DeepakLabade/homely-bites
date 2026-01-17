import { FormControl, FormDescription, FormField, FormItem } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useFormContext } from "react-hook-form"

const ImageSection = () => {
    const {control} = useFormContext()
  return (
    <div className="space-y-2 ">
        <div>
        <h2 className="text-2xl font-bold">Image</h2>

        <FormDescription>
            Upload an image to showcase your kitchen in the search result
        </FormDescription>
        </div>

        <div className="flex flex-col gap-8 md:w-[50%]">
            <FormField control={control} name="imageUrl" render={({field}) => (
                <FormItem>
                    <FormControl>
                        <Input type="file" className="bg-white border-none" accept=".jpg, .jpeg, .png" onChange={(event) => field.onChange(event.target.files ? event.target.files[0] : null)} />
                    </FormControl>

                </FormItem>
            )} />
        </div>
    </div>
  )
}

export default ImageSection
