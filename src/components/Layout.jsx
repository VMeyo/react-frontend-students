
import { Outlet } from "react-router-dom"    
import Navbar from "./Navbar"
import Footer from "./Footer"


export default function Layout() {
  return (
    <div>
      <Navbar />  
      Layout
      {/* render the current route selected */}
      <div className=" mx-12 p-4 text-black-100 pt-20 min-h-[90vh] ">
      <Outlet />
      </div> 
      <Footer />
    </div>
  )
}
