import { Dot, Home, PartyPopper, User } from 'lucide-react'
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation().pathname

  const menus = [
    {name:"Home",link:"/",icon:<Home size={19}/>},
    {name:"Events",link:"/events",icon:<PartyPopper size={19}/>},
    {name:"Account",link:"/account",icon:<User size={19}/>},
  ]

  return (
    <>
      
        <div className="fixed left-0 top-15 bg-white h-[580px] max-w-[300px] max-md:hidden border-r flex flex-col justify-start border-slate-200 p-3">
          {menus.map((u,i) => (
            <Link
            to={u.link} className={`p-3 border border-slate-200 flex mt-3 items-center group justify-between ${i + 1 == 1 ? 'rounded-t-2xl rounded-sm' : i + 1 == menus.length ? 'rounded-b-2xl rounded-sm' : 'rounded-sm'} ${location == u.link && "bg-blue-700 text-white font-semibold"}`}
            key={i}>
              <div className='text-sm text-transparent w-0 group-hover:text-gray-800 group-hover:w-full origin-left duration-300'>{u.name}</div>

              {u.icon}
            </Link>
          ))}
        </div>

        <div className="absolute w-full md:hidden bottom-0 z-40 p-2 flex justify-center gap-4 items-center">
          {menus.map((u,i) => (
            <Link
            to={u.link}
            className={`p-4 relative flex mt-3 items-center group gap-3 justify-center ${i + 1 == 1 ? 'rounded-l-full rounded-sm' : i + 1 == menus.length ? 'rounded-r-full rounded-sm' : 'rounded-sm'} ${location == u.link ? "bg-blue-500 text-white shadow-lg font-semibold ": "bg-transparent backdrop-blur-md border border-gray-100 p-3 pr-4"}`}
            key={i}>
              <div className={`text-sm ${location == u.link ? 'w-full ' : 'w-0 text-transparent'} duration-300`}>{u.name}</div>

              {u.icon}

              {u.name == "Account" && 
              <>
                <div className="absolute border-2 rounded-full border-white top-0 right-0">
                  <div className="w-3 h-3 bg-blue-700 rounded-full "></div>
                </div>
              </>}
            </Link>
          ))}
        </div>

    </>
  )
}

export default Sidebar