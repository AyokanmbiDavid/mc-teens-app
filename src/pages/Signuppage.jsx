import { Eye, EyeClosed, Unlock } from 'lucide-react';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Signuppage = () => {
  const navigate = useNavigate()
  const [userlogrequest,setuserlogrequest] = useState(
    {
      name:"",
      email:"",
      password: "",
      phone_number: "",
      showpassword: false,
    }
  )

  async function changeuserrequest(title, value) {
    if (title == "showpassword") {
      setuserlogrequest(
        {...userlogrequest,
          showpassword: !userlogrequest.showpassword,
        }
      )
    } else {
      
      setuserlogrequest({...userlogrequest,
        [title]: value
      })
    }
  }

  async function gotohome () {
    localStorage.setItem("mc_teens_user_login",JSON.stringify({loggedin:true}));
    navigate('/')
  }
  async function registeruser(e) {
    e.preventDefault();

    gotohome()
  }


  return (
    <>
        <div className="w-full h-[700px] flex items-center justify-center">
           
           {/* main frame */}
           <div className="md:max-w-xl w-full max-md:mx-4 p-3 my-12 ">
              <h1 className="text-2xl font-semibold">
                SignUp to M_C TEENS
              </h1>

              {/* form */}
              <form onSubmit={registeruser}
              className='mt-5'>
                  {/* input group */}
                  {/* full name */}
                  <div className="flex flex-col gap-3">
                    <label className=''>Full Name</label>
                    <input type="text" placeholder='Toms Jasmine'
                    className='p-3 py-5 border-0 rounded-3xl bg-gray-100'
                    onChange={(e) => changeuserrequest("name", e.target.value)} />
                  </div>

                  {/* email */}
                  <div className="flex flex-col gap-3 mt-3">
                    <label className=''>Email</label>
                    <input type="email" placeholder='john@gmail.com'
                    className='p-3 py-5 border-0 rounded-3xl bg-gray-100'
                    onChange={(e) => changeuserrequest("email", e.target.value)} />
                  </div>

                  {/* phone number */}
                  <div className="flex flex-col gap-3 mt-3">
                    <label className=''>Phone Number</label>
                    <input type="number" placeholder='080...,070..., and so on'
                    className='p-3 py-5 border-0 rounded-3xl bg-gray-100'
                    onChange={(e) => changeuserrequest("phone_number", e.target.value)} />
                  </div>

                   <div className="flex relative flex-col gap-3 mt-4">
                    <label className=''>Password</label>
                    <input type={userlogrequest.showpassword ? 'text' : 'password'} placeholder='******'
                    className='p-3 py-5 border-0 rounded-3xl bg-gray-100'
                    onChange={(e) => changeuserrequest("password", e.target.value)} />
                    <button
                    onClick={() => changeuserrequest("showpassword",userlogrequest.showpassword ? true : false )}
                    className="absolute right-2 bottom-1 bg-slate-100 p-4">
                      {userlogrequest.showpassword ? 
                      <Eye size={18} />: 
                      <EyeClosed size={18}/> }
                    </button>
                  </div>

                  <button
                  className=" w-full mt-7 p-3 py-4 bg-green-600  text-white max-md:text-sm text-xl font-semibold flex items-center justify-center gap-3 rounded-full">
                    SignUp <Unlock size={17} />
                  </button>
              </form>

              <div className="w-full text-center mt-3 ">
                <Link to={'/login'} className="underline font-semibold text-blue-500 p-2 rounded-full bg-blue-100">
                  login to m_c teens
                </Link>
              </div>
           </div>
        </div>
    </>
  )
}

export default Signuppage