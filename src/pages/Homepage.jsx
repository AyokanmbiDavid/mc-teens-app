import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar';
import { Lamp, PartyPopper, UserPlus } from 'lucide-react';
import { easeInOut, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
const Homepage = () => {
  console.log("userpage");
  
  const Excos = [
    {name:"Adefesobi Nathaniel",role:"President"},
    {name:"Shoremekun Omoteniola",role:"Vice President"},
    {name:"Ayokanmbi David",role:"General Secretary"},
    {name:"Adebayo Emmanuella",role:"Welfare Secretary"},
    {name:"Oroleke Eniola",role:"Prayer Cordinator"},
  ]
  return (
    <>
      <Navbar/>
      <Sidebar/>

        <div className="mt-18 max-w-3xl mx-auto p-2 max-md:w-full max-md:mb-15 h-[570px] overflow-y-auto">
          {/* welcome page */}
          <div className="w-full p-3">
            <h1 className="text-2xl flex text-slate-800 items-center">
              Welcome! <PartyPopper className='ml-4 text-green-950' size={21}/>, John.
            </h1>
            <p className='mt-3 text-sm text-slate-900'>
              This is the Miracle Center Teens Official website
            </p>
            <p className='text-sm'>
              I see you wish to know more about our services, and we all as a church.
            </p>

            {/* button to tour guide */}
            <motion.button
            animate={{scale:[1,1.2,1]}}
            transition={{repeat: Infinity, duration: 2, ease: "linear"}}
            className="flex mt-5 bg-green-200 border gap-3 border-green-500 text-green-700 p-2 text-sm shadow-xl rounded-full cursor-pointer">
              Take a tour guide <Lamp size={18}/>
            </motion.button>
          </div>

          {/* event latest */}
          <div className="w-full mt-4">
            <h1 className="text-xl font-semibold flex justify-between">
              Latest Events

              <Link to={'/events'} className="text-xs flex justify-center gap-2 items-center font-normal text-blue-600 p-2 bg-blue-100 rounded-full cursor-pointer">
                go to events <PartyPopper size={18} />
              </Link>
            </h1>

            <div className="mt-2 w-full h-[300px] bg-pic flex items-center justify-center border border-blue-200">
              <h1 className="text-blue-700 text-2xl">
                Picture not uploaded
              </h1>
            </div>
          </div>

          {/* executives */}
          <div className="mt-10">
            <h1 className="text-xl font-semibold">
              The Executives
            </h1>

            <div className="mt-4 flex w-full p-2 overflow-x-auto">
              {Excos.map((u,i) => (
                <>
                  <div  key={i} className="p-2 flex flex-col items-center justify-between w-[170px] gap-3 shrink-0">
                    <span className="p-2 text-sm bg-gray-100 rounded-full">
                      {u.role}
                    </span>
                    <div className="w-full h-[150px] bg-blue-100 flex items-center justify-center text-2xl text-blue-700 rounded-full ">
                      {u.name.charAt(0)}
                    </div>
                    <p  className='text-center'>{u.name}</p>

                    <button className="flex w-full items-center justify-center gap-3 cursor-pointer  duration-200">
                      <span className="bg-blue-500 text-white px-6 p-2 rounded-full hover:shadow-xl">Follow</span>
                      <UserPlus size={18}/>
                    </button>
                  </div>
                </>
              ))}
            </div>
          </div>
      </div>
    </>
  )
}

export default Homepage