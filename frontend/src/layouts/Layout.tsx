import Footer from "@/components/Footer"
import Header from "@/components/Header"
import Hero from "@/components/Hero"

type props = {
    children: React.ReactNode
    showhero?: boolean
}

const Layout = ({children, showhero = false}: props) => {
  return (
    <div className="flex flex-col min-h-screen container">
      <Header />

      {showhero && <Hero />}

      <div className="container mx-auto flex-1 py-10 px-5">{children}</div>

      <Footer />
    </div>
  )
}

export default Layout
