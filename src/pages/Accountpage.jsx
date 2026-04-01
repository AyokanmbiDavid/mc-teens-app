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
          <div className="flex w-full justify-between md:justify-center gap-4 items-center border border-slate-200 bg-white p-2">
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

          <div className="flex w-full gap-3 justify-between">
            {/* logout or change account */}
          <button 
          onClick={() => logout()}
          className="mt-4 w-full flex justify-center gap-3 items-center p-3 py-4 bg-red-100 border border-red-200 cursor-pointer text-red-700">
            logout <User size={18} className='text-red-500'/>
          </button>

          {/* update info */}
          {/* logout or change account */}
          <button 
          className="mt-4 w-full flex justify-center gap-3 items-center p-3 py-4 border border-blue-200 cursor-pointer text-blue-700">
             Update Info.. <UserPen size={18}/>
          </button>
          </div>

          {/* users to follow */}
        <div className="mt-4">
          <h1 className="text-xl">
            You might know
          </h1>

          {/* users card flow */}
          <div className="mt-3 p-3 bg-white w-full border border-slate-200 flex overflow-x-auto gap-3">
              {followusers.map((u,i) => (
                <>
                  <div className="p-3 border border-gray-200 shrink-0 w-[150px] text-center flex flex-col justify-center items-center" key={i}>
                      <h1 className="flex justify-center items-center text-2xl font-semibold w-[80px] h-[80px] rounded-full bg-green-100">
                        {u.charAt(0)}
                      </h1>

                      <h1 className="mt-2">{u}</h1>
                      <button className="mt-1 w-full flex justify-center gap-3 items-center bg-slate-100p p-2 border border-gray-200 ">
                        Follow <UserPlus size={18}/>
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