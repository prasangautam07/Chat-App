import { useState } from 'react'
import {Routes, Route} from 'react-router-dom'
import { SignupPage } from './pages/SignupPage'
import { LoginPage } from './pages/LoginPage'
import { HomePage } from './pages/HomePage'
import { ProtectedRoutes } from './ProtectedRoutes'


function App() {

  return (
    <>
      <Routes>
        <Route element={<ProtectedRoutes />} >
          <Route path='/' element={<HomePage />} />
          <Route path='/chat/:userId' element={<HomePage />} />
        </Route>
        <Route path='/signup' element={<SignupPage />} />
        <Route path='/login' element={<LoginPage />} />
      </Routes>
    </>
  )
}

export default App
