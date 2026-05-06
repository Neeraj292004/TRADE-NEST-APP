import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AssetDetails from './pages/AssetDetails'
import Portfolio from './pages/Portfolio'
import Explore from './pages/Explore'
import PaymentGateway from './pages/PaymentGateway'

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="container pt-20 pb-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/asset/:symbol" element={<AssetDetails />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/payment/:gateway" element={<PaymentGateway />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
