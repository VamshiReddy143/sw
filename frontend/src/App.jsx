import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './pages/Auth/Login'
import Recuiter from './pages/Recuiter/Recuiter'
import Freelancer from './pages/Freelancer/Freelancer'
import SkillSeeker from './pages/SkillSeeker/SkillSeeker'

const Layout = ({ children }) => {
  const location = useLocation()

  // Hide Navbar & Footer on login page
  const hideLayout = location.pathname === "/login"

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      {!hideLayout }
      
      <main className="flex-grow">{children}</main>
      
      {!hideLayout && <Footer />}
    </div>
  )
}

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
           <Route path="/recuiter" element={<Recuiter />} />
            <Route path="/freelancer" element={<Freelancer />} />
            <Route path="/skillseeker" element={<SkillSeeker />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
