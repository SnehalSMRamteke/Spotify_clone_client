import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import { ToastContainer } from 'react-toastify'
import Profile from './components/Profile'
import EditProfile from './components/EditProfile'
import PlaylistSongs from './components/PlaylistSongs'
import ProtectedRoute from './components/ProtectedRoute'


function App() {
  

  return (
    <>
      <BrowserRouter>
          <Routes>
              {/* <Route path='/' element={<Login />}></Route> */}
              <Route path='/register' element={<Register />}></Route>
              <Route path='/getUserInfo' element={<Profile />}></Route>
              <Route path='/editprofile' element={<EditProfile />}></Route>
              <Route path="/songs/:id" element={<PlaylistSongs />} />

              {/* Protected Routes */}
          {/* <Route element={<ProtectedRoute />}> */}
              <Route path='/dashboard' element={<Dashboard />}></Route>
              <Route path='/' element={<Dashboard />}></Route>
          {/* </Route> */}

          <Route path='*' element={<h1>404 not found</h1>}></Route>

          </Routes>
      
      </BrowserRouter>
      <ToastContainer />
    </>
  )
}

export default App
