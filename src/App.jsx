import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import HeroSection from './Components/HomePage/HeroSection'
import Navbar from './Components/HomePage/Navbar'
import Services from './Components/HomePage/Services'
import WhyUs from './Components/HomePage/WhyUs'
import Testimonials from './Components/HomePage/Testimonials'
import Footer from './Components/HomePage/Footer'
import Contact from './Components/HomePage/Contact'
import About from './Components/HomePage/About'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <Navbar />
      <HeroSection/>
      <WhyUs />
      <Services />
      <About/>
      <Testimonials />
      <Contact />
      <Footer />
       
    </>
  )
}

export default App
