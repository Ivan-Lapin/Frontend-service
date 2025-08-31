import React from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Rates from './pages/Rates'
import './App.css'  // подключаем стили

function App() {
  return (
    <Router>
      <nav className="navbar">
        <NavLink to="/" className="nav-link" activeclassname="active">Главная</NavLink>
        <NavLink to="/login" className="nav-link" activeclassname="active">Вход / Регистрация</NavLink>
        <NavLink to="/rates" className="nav-link" activeclassname="active">Курсы валют</NavLink>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/rates" element={<Rates />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
