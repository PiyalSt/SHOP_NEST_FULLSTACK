import React from 'react'
import { BrowserRouter } from 'react-router'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Homepage from './pages/Homepage'
import Shoppage from './pages/Shoppage'
import ProductDetails from './pages/ProductDetails'
import ShoppingCart from './pages/ShoppingCart'
import CheckOut from './pages/CheckOut'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      {/* <Homepage /> */}
      {/* <Shoppage /> */}
      {/* <ProductDetails /> */}
      {/* <ShoppingCart /> */}
      <CheckOut />
      <Footer />
    </BrowserRouter>
  )
}

export default App