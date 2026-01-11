import React from 'react'
import Home from './pages/Home'
import Tours from './pages/Tours'
import Tips from './pages/Tips'
import Contact from './pages/Contact'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path= "/" element={<Home/>} />
        <Route path= "/tours" element={<Tours/>} />
        <Route path= "/tips" element={<Tips/>} />
        <Route path= "/contact" element={<Contact/>} />
        <Route path= "*" element={<NotFound/>} />
      </Routes>
    </Router>
  )
}

export default App