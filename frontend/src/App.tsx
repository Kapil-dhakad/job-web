import React, { useEffect, useState } from 'react'
import Login from './pages/Login'
import api from './services/api'
import Dashboard from './pages/Dashboard';


const App = () => {

  const [isAuth, setIsAuth] = useState<boolean | null>(null);

  useEffect(() => {
   api.get('/auth/me')
   .then(()=> setIsAuth(true))
   .catch(()=> setIsAuth(false))

  }, [])

  if (isAuth === null) return <p>Loading...</p>
  
  return isAuth ? <Dashboard/> : <Login/>
}

export default App
