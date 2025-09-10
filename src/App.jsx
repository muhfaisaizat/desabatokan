// import { useState } from 'react'
// import './App.css'
import Navbar from './components/ui/Navbar'
import About from './pages/About';
import Footer from './pages/Footer';
import Home from './pages/Home';
import 'preline/preline'; 
import Portofolio from './pages/Portofolio';
// import Velocity from './components/ui/Velocity';


function App() {
 

  return (
    <div className='bg-gray-100'>
      <Navbar/>
      <Home/>
      {/* <Velocity/> */}
      <Portofolio/>
      {/* <Velocity/> */}
      <About/>
      <Footer/>
    </div>
  )
}

export default App
