import { BellDot, Home, Menu, PartyPopper, Sidebar, User } from 'lucide-react'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Navbar = () => {


  return (
    <>
      <div className="absolute w-full z-40 top-0 left-0 p-3 flex  justify-between ">
        {/* with navbar and title later image */}
        <div className="flex gap-2 items-center">
          <div className="p-5 bg-blue-500 rounded-full"></div>
          <h1 className="text-lg font-semibold ml-3 px-6 py-1 bg-blue-transparent backdrop-blur-sm rounded-full">
            M_C TEENS
            <p className='text-xs font-normal'>RCCG Miracle Center</p>
            </h1>
        </div>

        <button className="flex justify-betweeen gap-3 items-center border border-blue-200 bg-blue-100 text-blue-700 shadow-md p-2 px-4 rounded-full">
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