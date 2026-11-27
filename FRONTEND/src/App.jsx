import React from 'react'
import { BrowserRouter } from 'react-router'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Homepage from './pages/Homepage'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Homepage />
      <Footer />
    </BrowserRouter>
  )
}

export default App