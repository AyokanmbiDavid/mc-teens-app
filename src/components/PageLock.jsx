import React from 'react'
import { Navigate} from 'react-router-dom'

const PageLock = ({children}) => {
  const checkifuserloggedin = JSON.parse(localStorage.getItem("mc_teens_user_login")) || {}

  if (!checkifuserloggedin.loggedin) {
   return <Navigate to='/login' replace />
  }

  return children
}

export default PageLock