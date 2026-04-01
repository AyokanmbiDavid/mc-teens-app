import { app_provider } from "./components/ContextProvider"
import { Route,Routes } from "react-router-dom"
import Homepage from "./pages/Homepage"
import { useContext } from "react"
import Loginpage from "./pages/Loginpage"
import PageLock from "./components/PageLock"
import Signuppage from "./pages/Signuppage"
import Eventpage from "./pages/Eventpage"
import Accountpage from "./pages/Accountpage"

const App = () => {
  const {notifystatus} = useContext(app_provider)

  return (
    <>
      {notifystatus.show == true && 
      <Notify/>}

      <div className="bg-grid">
        <Routes>
          <Route path='' element={<PageLock > <Homepage/> </PageLock>} />
          <Route path='/events' element={<PageLock > <Eventpage/> </PageLock>} />
          <Route path='/account' element={<PageLock > <Accountpage/> </PageLock>} />
          <Route path='/login' element={<Loginpage/>} />
          <Route path='/register' element={<Signuppage/>} />
        </Routes>
      </div>
    </>
  )
}

export default App