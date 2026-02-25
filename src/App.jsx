import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import NavBar from '/src/components/NavBar.jsx'
import Hero from '/src/components/Hero.jsx'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App overflow-x-hidden">
    <NavBar /> 
     <Hero />
     <Footer />
    </div>
  )
}

export default App
