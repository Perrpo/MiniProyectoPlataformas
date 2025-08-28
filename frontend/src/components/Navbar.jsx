import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const isActive = (path) => location.pathname === path
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" style={{ textDecoration: 'none', color: 'inherit' }}>Reservas Campus</Link>
        <nav className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Inicio</Link>
          <Link to="/resources" className={`nav-link ${isActive('/resources') ? 'active' : ''}`}>Recursos</Link>
          <Link to="/bookings" className={`nav-link ${isActive('/bookings') ? 'active' : ''}`}>Reservas</Link>
        </nav>
      </div>
    </header>
  )
}


