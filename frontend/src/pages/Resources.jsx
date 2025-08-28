import { useEffect, useState } from 'react'

export default function Resources() {
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await fetch('/api/resources')
        if (!res.ok) throw new Error('No se pudo cargar recursos')
        const data = await res.json()
        setResources(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filtered = resources.filter(r =>
    r.name.toLowerCase().includes(query.toLowerCase()) ||
    (r.type || '').toLowerCase().includes(query.toLowerCase())
  )

  return (
    <section className="section">
      <div className="container">
        <div className="card" style={{ marginBottom: 16 }}>
          <h2 style={{ marginTop: 0 }}>Recursos</h2>
          <input
            className="input"
            placeholder="Buscar por nombre o tipo"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {loading && <p className="muted">Cargando...</p>}
          {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
        </div>

        <ul className="grid cards list">
          {filtered.map(r => (
            <li key={r.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontWeight: 800 }}>{r.name}</div>
                <span className="badge info">{r.type}</span>
              </div>
              {r.capacity != null && <div className="muted">Capacidad: {r.capacity}</div>}
              {r.location && <div className="muted">Ubicación: {r.location}</div>}
              <div>
                {r.available ? <span className="badge success">Disponible</span> : <span className="badge warn">No disponible</span>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}


