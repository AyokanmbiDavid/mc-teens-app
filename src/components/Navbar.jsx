import { BellDot, Home, Menu, PartyPopper, Sidebar, User } from 'lucide-react'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Navbar = () => {


  return (
    <>
      <div className="fixed w-full top-0 z-40 left-0 p-3 backdrop-blur-md bg-transparent border-b border-slate-200 flex justify-between ">
        {/* with navbar and title later image */}
        <div className="flex gap-2 items-center">
          <div className="p-5 bg-blue-500 rounded-md"></div>
          <h1 className="text-xl font-semibold ">M_C TEENS</h1>
        </div>

        <button className="flex justify-betweeen gap-3 items-center border border-blue-200 bg-blue-100 text-blue-700 shadow-md p-2">
          <span className="max-md:hidden">
            Notification
          </span>
          <BellDot size={18}/>
        </button>
      </div>
    </>
  )
}

export default Navbar