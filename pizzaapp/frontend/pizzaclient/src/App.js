import { useState } from 'react'
import './App.css'
import Navbar from './pages/Navbar'
import { Route, Routes } from 'react-router-dom';

import Home from './pages/Home'
import OurPizza from './pages/';
import BuildPizza from './pages/BuildPizza'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AuthContext from './pages/AuthContext'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {

  const [isAuth, setAuth] = useState(false);
  const login = () => setAuth(true);
  const logout = () => setAuth(false);

  return (
    <div>
      <ToastContainer />
      <AuthContext.Provider value={{isAuth , login , logout}}>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/ourpizza' element={<OurPizza />} />
          <Route path='/buildpizza' element={<BuildPizza />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
        </Routes>
      </AuthContext.Provider>
    </div>
  )
}

export default App
