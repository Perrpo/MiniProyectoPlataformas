import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Reserva recursos del campus con facilidad</h1>
          <p>Salas, proyectores y laboratorios en una plataforma rápida y moderna.</p>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link to="/resources" className="btn primary">Explorar recursos</Link>
            <Link to="/bookings" className="btn">Crear una reserva</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container grid cards">
          <div className="card">
            <h3>Catálogo unificado</h3>
            <p className="muted">Busca y filtra recursos por tipo, capacidad y ubicación.</p>
          </div>
          <div className="card">
            <h3>Reservas sin choques</h3>
            <p className="muted">Validación de solapamiento para evitar dobles reservas.</p>
          </div>
          <div className="card">
            <h3>Listas rápidas</h3>
            <p className="muted">Interfaz veloz con Vite + React y diseño responsivo.</p>
          </div>
        </div>
      </section>
    </>
  )
}


