import React, { useEffect, useState } from 'react'
import Login from './pages/Login'
import api from './services/api'
import Dashboard from './pages/Dashboard';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import Jobs from './pages/Jobs';
import CreateJob from './pages/CreateJob';
import EditJob from './pages/EditJob';


const App = () => {

  const [isAuth, setIsAuth] = useState<boolean | null>(null);

  useEffect(() => {
   api.get('/auth/me')
   .then(()=> setIsAuth(true))
   .catch(()=> setIsAuth(false))

  }, [])

  if (isAuth === null) return <p>Loading...</p>
  
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={isAuth ? <Dashboard /> : <Login />} />
        <Route path="/jobs" element={isAuth ? <Jobs /> : <Navigate to="/" />} />
        <Route path="/create-job" element={isAuth ? <CreateJob /> : <Navigate to="/" />} />
        <Route path="/edit-job/:id" element={isAuth ? <EditJob /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
