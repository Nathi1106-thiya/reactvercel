import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Arr from './Arr'
import Obj from './Obj'
import ArrofObj from './ArrofObj'
import Navbar from './Navbar'
import Home from './Home'

const Routers = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route index element={<Home />} />
        <Route path="arr" element={<Arr />} />
        <Route path="obj" element={<Obj />} />
        <Route path="arrobj" element={<ArrofObj />} />
      </Routes>
    </>
  )
}

export default Routers
