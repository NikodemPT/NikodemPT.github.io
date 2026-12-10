// menu nawigacyjne

import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">PlantCare 🌱</h2>

      <div className="nav-links">
        <NavLink to="/">Panel główny</NavLink>
        <NavLink to="/my-plants">Moje rośliny</NavLink>
        <NavLink to="/database">Baza roślin</NavLink>
      </div>
    </nav>
  )
}

export default Navbar