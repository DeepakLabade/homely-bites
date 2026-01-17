import SearchBar, { SearchForm } from "@/components/SearchBar"
import { useNavigate } from "react-router-dom"

const HomePage = () => {
  const navigate = useNavigate()

  const handleSearchSubmit = (searchFormValues: SearchForm) => {
    navigate({
      pathname: `/search/${searchFormValues.searchQuery}`,
    })
  }

  return (
    <div className="flex flex-col gap-12">
      <div className="md:px-32 bg-white rounded shadow-md py-8 flex flex-col gap-5 text-center -mt-16">
        <h1 className="text-5xl font-bold tracking-tight text-red-600">Discover The Best Homemade Food Now</h1>

        <span className="text-xl">Food is just a click away</span>

        <SearchBar placeHolder="Search By location" onSubmit={handleSearchSubmit} />
      </div>

      <div className="grid md:grid-cols-2">
        
      </div>
    </div>
  )
}

export default HomePage
