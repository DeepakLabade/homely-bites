const Footer = () => {
  return (
    <div className="bg-red-500 py-10">
      <div className="container px-5 mx-auto flex flex-col md:flex-row justify-between items-between"> 
        <span className="text-3xl text-white font-bold tracking-tight">
            Homely Bites
        </span>

        <span className="text-white font-bold tracking-tight flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms and conditions</span>
        </span>
      </div>
    </div>
  )
}

export default Footer
