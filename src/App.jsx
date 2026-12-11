// App.jsx - konfiguracja tras React Router
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard'
import MyPlants from './pages/MyPlants'
import PlantDatabase from './pages/PlantDatabase'
import Navbar from './components/Navbar'
import './App.css'






function App() {
  // Wspólny stan pozwala stronie głównej i kolekcji używać tej samej listy.
  const [plants, setPlants] = useState(() => {
    const savedPlants = localStorage.getItem('myPlants')
    return savedPlants ? JSON.parse(savedPlants) : []
  })

  // Zapis listy zachowuje kolekcję po odświeżeniu strony.
  useEffect(() => {
    localStorage.setItem('myPlants', JSON.stringify(plants))
  }, [plants])





  
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard plants={plants} />} />
        <Route path="/my-plants" element={<MyPlants plants={plants} setPlants={setPlants} />} />
        <Route path="/database" element={<PlantDatabase />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
