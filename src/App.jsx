import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Pricing from './components/Pricing'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="bg-[#F5E6D3] min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Pricing />
          <About />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
