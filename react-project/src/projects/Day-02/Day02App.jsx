import React from 'react'
import Box from './Box'
import Product from './Product'
import Navbar from './Navbar'
import Contain from './Contain'
import Home from './Home'

const Day02App = () => {
  return (
    <>
      <Navbar />
      <Box>
        <Product title={' ' + 'Fruits'} />
      </Box>
      <Contain Paithiyam={'Nathi'} Name={'Nathiya'} />
      <Home />
    </>
  )
}

export default Day02App
