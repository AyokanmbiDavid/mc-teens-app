import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { ArrowRight, User, UserPen, UserPlus } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom'

const Accountpage = () => {
  const navigate = useNavigate()

  async function logout() {
      localStorage.removeItem("mc_teens_user_login");
      navigate('/login')
  }

  const followusers = [
    'Mike James','Dally Backey','Dawn Bosten'
  ]
  return (
    <>
      <Navbar/>
        <Sidebar/>
        <div className="w-full h-[570px] max-md:w-full max-w-3xl mx-auto mt-17 p-2 max-md:mb-15">
          {/* profile pic and some others */}
         <div className="flex max-md:flex-col">
           <div className="flex w-full gap-4 items-start p-2">
              {/* pic letter */}
              <h1 className='text-5xl p-4 px-6 ml-4 bg-blue-100 rounded-full'>J</h1>

              {/* info */}
              <div className="flex flex-col justify-end items-end text-slate-600">
                <h1 className="text-xl font-semibold">John Doe</h1>
                <h1 className="text-xl font-semibold">John@gmail.com</h1>
                <h1 className="text-xl font-semibold">09023348839</h1>
                {/* followers and following */}
                <div className="flex text-xs">
                  <div className="cursor-pointer p-2 border border-slate-200">
                    Following 
                    <span className='font-semibold ml-4'>2</span>
                  </div>
                   <div className="cursor-pointer p-2 border border-slate-200">
                    Followers 
                    <span className='font-semibold ml-4'>50</span>
                  </div>
                </div>
              </div>
          </div>

          <div className="flex lg:flex-col w-full gap-3 justify-between">
            {/* logout or change account */}
          <button 
          onClick={() => logout()}
          className="mt-4 w-full flex gap-3 text-sm items-center justify-between cursor-pointer text-white">
            <span className="p-2 w-full rounded-full text-center bg-red-500 text-white">
              Logout
            </span>
             <span className="bg-red-500 p-2 rounded-full">
              <User size={18} className=' text-white'/>
             </span>
          </button>

          {/* update info */}
          {/* logout or change account */}
          <button 
          className="mt-4 w-full flex justify-between gap-3 text-sm items-center cursor-pointer ">
             <span className="p-2 w-full text-blue-700 border border-blue-300 rounded-full text-center ">
              Update Pro..
            </span>
             <span className="bg-blue-500 p-2 text-white rounded-full">
              <UserPen size={18}/>
             </span>
             
          </button>
          </div>
         </div>

          {/* users to follow */}
        <div className="mt-10">
          <h1 className="text-xl pl-3 font-semibold">
            You should Know
          </h1>

          {/* users card flow */}
          <div className=" p-3 w-full flex overflow-x-auto gap-3">
              {followusers.map((u,i) => (
                <>
                  <div className="p-3 shrink-0 w-[150px] text-center flex flex-col justify-center items-center" key={i}>
                      <h1 className="flex justify-center items-center text-2xl font-semibold w-[80px] h-[80px] rounded-full bg-green-100">
                        {u.charAt(0)}
                      </h1>

                      <h1 className="mt-2">{u}</h1>
                      <button className="mt-1 w-full flex justify-center gap-3 items-center p-2">
                       <span className="w-full p-2 border border-blue-300 text-blue-700 rounded-full hover:bg-blue-500 hover:text-white cursor-pointer">
                         Follow
                       </span>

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

export default Accountpage