import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Homepage from './pages/Homepage'
import Shoppage from './pages/Shoppage'
import ProductDetails from './pages/ProductDetails'
import ShoppingCart from './pages/ShoppingCart'
import CheckOut from './pages/CheckOut'
import CheckOutStepTwo from './pages/CheckOutStepTwo'
import CheckOutStepThree from './pages/CheckOutStepThree'
import CheckOutFour from './pages/CheckOutFour'
import Dashboard from './pages/admin/Dashboard'
import AdminLayout from './layouts/admin/AdminLayout'
import Products from './pages/admin/Products'
import Categories from './pages/admin/Categories'
import Orders from './pages/admin/Orders'
import Customers from './pages/admin/Customers'
import Coupons from './pages/admin/Coupons'
import Settings from './pages/admin/Settings'

const App = () => {
  return (
    <BrowserRouter>
      {/* <Navbar /> */}
      {/* <Homepage /> */}
      {/* <Shoppage /> */}
      {/* <ProductDetails /> */}
      {/* <ShoppingCart /> */}
      {/* <CheckOut /> */}
      {/* <CheckOutStepTwo /> */}
      {/* <CheckOutStepThree /> */}
      {/* <CheckOutFour /> */}
      {/* <Footer /> */}

      {/* Admin Dashboard */}
      <Routes>
        <Route path='/admin' element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='products' element={<Products />} />
          <Route path='categories' element={<Categories />} />
          <Route path='orders' element={<Orders />} />
          <Route path='customers' element={<Customers />} />
          <Route path='coupons' element={<Coupons />} />
          <Route path='settings' element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App