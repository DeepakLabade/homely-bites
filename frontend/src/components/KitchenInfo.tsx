import { Kitchen } from "@/types"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card"
import { Dot } from "lucide-react"

type Props = {
  kitchen: Kitchen
}

const KitchenInfo = ({ kitchen }: Props) => {
  return (
    <Card className="border-slate-200">
      <CardHeader>
        <CardTitle className="text-3xl font-bold tracking-tight">
          {kitchen.kitchenName}
        </CardTitle>

        <CardDescription>
          veg/Non-veg
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-wrap">
        {kitchen.address} <br /> {kitchen.city}
      </CardContent>
    </Card>
  )
}

export default KitchenInfo
