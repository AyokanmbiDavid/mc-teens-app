import { Eye, EyeClosed, Unlock } from 'lucide-react';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Loginpage = () => {
  const navigate = useNavigate()
  const [userlogrequest,setuserlogrequest] = useState(
    {
      email:"",
      password: "",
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

  async function loginuser(e) {
    e.preventDefault();
    gotohome()
  }

  return (
    <>
        <div className="w-full h-screen flex items-center justify-center">
           
           {/* main frame */}
           <div className="md:max-w-lg w-full max-lg:mx-6 p-3">
              <h1 className="text-2xl font-semibold">
                Login to M_C TEENS
              </h1>

              {/* form */}
              <form onSubmit={loginuser}
              className='mt-5'>
                  {/* input group */}
                  <div className="flex flex-col gap-3">
                    <label className=''>Email</label>
                    <input type="email" placeholder='john@gmail.com'
                    className='p-3 py-5 border-0 rounded-3xl bg-gray-100'
                    onChange={(e) => changeuserrequest("email", e.target.value)} />
                  </div>

                   <div className="flex relative flex-col gap-3 mt-4">
                    <label className=''>Password</label>
                    <input type={userlogrequest.showpassword ? 'text' : 'password'} placeholder='******'
                    className='p-3 py-5 border-0 rounded-3xl bg-gray-100'
                    onChange={(e) => changeuserrequest("password", e.target.value)} />
                    <button
                    onClick={() => changeuserrequest("showpassword",userlogrequest.showpassword ? true : false )}
                    className="absolute right-2 bottom-3 bg-gray-200 p-3 rounded-full">
                      {userlogrequest.showpassword ? 
                      <Eye size={18} />: 
                      <EyeClosed size={18}/> }
                    </button>
                  </div>

                  <button className=" w-full mt-7 p-3 py-4 bg-green-600  text-white text-xl font-semibold flex items-center justify-center gap-3 rounded-full">
                    Login <Unlock size={17} />
                  </button>
              </form>

              <div className="w-full text-center mt-3 ">
                <Link to={'/register'} className="underline font-semibold text-blue-500 p-2 bg-blue-100 rounded-full">
                  sign_up to m_c teens
                </Link>
              </div>
           </div>
        </div>
    </>
  )
}

export default Loginpage