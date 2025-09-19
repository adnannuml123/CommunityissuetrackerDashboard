import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/dashboard/Dashboard'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path={ "/" } index element={ <LandingPage /> } />
        {/* Protected Routes */}
        <Route path={ "/auth/dashboard/*" } element={ <Dashboard /> } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
