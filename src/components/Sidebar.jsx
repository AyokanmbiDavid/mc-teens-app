import { Home, PartyPopper, User } from 'lucide-react'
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
            to={u.link} className={`p-3 border border-slate-200 flex mt-3 items-center group justify-between ${location == u.link && "bg-blue-100 font-semibold text-slate-800"}`}
            key={i}>
              <div className='text-sm text-transparent w-0 group-hover:text-gray-800 group-hover:w-full origin-left duration-300'>{u.name}</div>

              {u.icon}
            </Link>
          ))}
        </div>

        <div className="fixed w-full md:hidden bg-white bottom-0 z-40 p-2 pb-3 border-t border-slate-200 flex justify-around items-center">
          {menus.map((u,i) => (
            <Link
            to={u.link}
            className={`p-3 flex mt-3 items-center group gap-3 justify-between ${location == u.link && "bg-blue-100 font-semibold text-slate-800"}`}
            key={i}>
              <div className={`text-sm ${location == u.link ? 'w-full ' : 'w-0 text-transparent'} duration-300`}>{u.name}</div>

              {u.icon}
            </Link>
          ))}
        </div>

    </>
  )
}

export default Sidebar