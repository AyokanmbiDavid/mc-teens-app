import React, { createContext, useState } from 'react'

export const app_provider = createContext();

const ContextProvider = (children) => {
  const notifystatus = useState({
    type: "",
    message: "",
    show: false,
  })

  return (
    <app_provider.Provider value={{notifystatus}}>
      {children.children}
    </app_provider.Provider>
  )
}

export default ContextProvider