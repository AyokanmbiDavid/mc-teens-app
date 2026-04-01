import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar  from '../components/Sidebar'

const Eventpage = () => {
  return (
    <>
      <Navbar/>

      <div className="w-full mt-12 flex">
        <Sidebar/>
      </div>
    </>
  )
}

export default Eventpage