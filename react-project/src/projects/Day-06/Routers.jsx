import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Content from './Content'
import Login from './Login'
import Mainroutert from './Mainroutert'
import Register from './Register'

const Routers = () => {
  return (
    <Routes>
      <Route element={<Mainroutert />}>
        <Route index element={<Home />} />
        <Route path="content" element={<Content />} />
      </Route>

      <Route path="login" element={<Login />} />
      <Route path="Register" element={<Register />} />
    </Routes>
  )
}

export default Routers
