import { SearchState } from "@/pages/SearchPage"
import { Kitchen, KitchenSearchResponse } from "@/types"
import { useQuery } from "react-query"

const BASE_URL = import.meta.env.VITE_BASE_URL

export const useGetKitchen = (kitchenId?: string) => {
  const getKitchenByIdRequest = async (): Promise<Kitchen> => {
    const response = await fetch(`${BASE_URL}/api/kitchen/${kitchenId}`)

    if (!response.ok) {
      throw new Error("Failed to get kitchen")
    }

    return response.json()
  }

  const { data: kitchen, isLoading } = useQuery(
    "fetchKitchen",
    getKitchenByIdRequest,
    {
      enabled: !!kitchenId,
    }
  )

  return { kitchen, isLoading }
}

export const useSearchKitchen = (
  searchState: SearchState,
  city?: string
) => {
  const createSearchRequest = async (): Promise <KitchenSearchResponse> => {
    const params = new URLSearchParams()

    params.set("searchQuery", searchState.searchQuery)
    params.set("sortOption", searchState.sortOption)

    const response = await fetch(
      `${BASE_URL}/api/kitchen/search/${city}?${params.toString()}`
    )

    if (!response.ok) {
      throw new Error("Failed to get kitchen")
    }

    return response.json()
  }

  const { data: result, isLoading } = useQuery(
    ["serachKitchen", searchState],
    createSearchRequest,
    {
      enabled: !!city,
    }
  )

  return { result, isLoading }
}

