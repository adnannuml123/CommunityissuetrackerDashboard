import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/dashboard/Dashboard'
import Login from './pages/auth/Login'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path={ "/" } index element={ <LandingPage /> } />
        <Route path={ "/auth" } element={ <Login /> } />
        {/* Protected Routes */}
        <Route path={ "/auth/dashboard/*" } element={ <Dashboard /> } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
