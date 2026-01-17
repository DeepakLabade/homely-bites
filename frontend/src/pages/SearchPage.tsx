import { useSearchKitchen } from "@/api/KitchenApi"
import SearchBar, { SearchForm } from "@/components/SearchBar"
import SearchResultCard from "@/components/SearchResultCard"
import SearchResultInfo from "@/components/SearchResultInfo"
import { useState } from "react"
import { useParams } from "react-router-dom"

export type SearchState = {
  searchQuery: string
  sortOption: string
}

const SearchPage = () => {
  const { city } = useParams()

  const [searchState, setSearchState] = useState<SearchState>({
    searchQuery: "",
    sortOption: "bestMatch",
  })

  const [isExpanded, setIsExpanded] = useState<boolean>(false)

  const { result, isLoading } = useSearchKitchen(searchState, city)

  const setSortOption = (sortOption: string) => {
    setSearchState((prevState) => ({
      ...prevState,
      sortOption,
      page: 1,
    }))
  }

  const setSearchQuery = (searchFormData: SearchForm) => {
    setSearchState((prevState) => ({
      ...prevState,
      searchQuery: searchFormData.searchQuery,
      page: 1,
    }))
  }

  const resetSearch = () => {
    setSearchState((prevState) => ({
      ...prevState,
      searchQuery: "",
      page: 1,
    }))
  }

  if (isLoading) {
    ;<span>Loading...</span>
  }

  if (!result?.data || !city) {
    return <span>No results found</span>
  }

  return (

      <div id="main-content" className="flex flex-col gap-5">
        <SearchBar
          searchQuery={searchState.searchQuery}
          onSubmit={setSearchQuery}
          placeHolder="Search by Kitchen Name"
          onReset={resetSearch}
        />

        <div className="flex justify-between flex-row gap-3 lg:flex-row">
          <SearchResultInfo city={city} />

          {/* <SortOptionDropdown
            sortOption={searchState.sortOption}
            onChange={(value) => setSortOption(value)}
          /> */}
        </div>
        <div className="flex flex-row flex-wrap gap-16 ml-5 mt-4">

        {result.data.map((kitchen) => (
          <SearchResultCard kitchen={kitchen} />
        ))}

      </div>

      </div>
  )
}

export default SearchPage
