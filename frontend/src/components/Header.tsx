import { Link } from "react-router-dom"
import MainNav from "./MainNav"
import MobileNav from "./MobileNav"

const Header = () => {
  return (
    <div className="border-b-2 border-b-red-500 py-4 ">
      <div className="mx-auto flex justify-between items-center px-5">
        <Link to={"/"} className="text-3xl font-bold tracking-tight text-red-500">Homely Bites</Link>  

        <div className="md:hidden">
          <MobileNav />
        </div>

        <div className="hidden md:block">
          <MainNav />  
        </div> 
      </div>
    </div>
  )
}

export default Header
