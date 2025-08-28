import { useEffect, useMemo, useState } from 'react'

export default function Bookings() {
  const [bookings, setBookings] = useState([])
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({ userId: '1', resourceId: '', startTime: '', endTime: '' })

  const resourceMap = useMemo(() => Object.fromEntries(resources.map(r => [String(r.id), r])), [resources])

  const loadAll = async () => {
    setLoading(true)
    setError('')
    try {
      const [resB, resR] = await Promise.all([
        fetch('/api/bookings'),
        fetch('/api/resources')
      ])
      if (!resB.ok) throw new Error('Error cargando reservas')
      if (!resR.ok) throw new Error('Error cargando recursos')
      setBookings(await resB.json())
      setResources(await resR.json())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadAll() }, [])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: Number(form.userId),
          resourceId: Number(form.resourceId),
          startTime: form.startTime,
          endTime: form.endTime
        })
      })
      if (!res.ok) {
        const msg = (await res.json()).error || 'No se pudo crear'
        throw new Error(msg)
      }
      setForm({ userId: '1', resourceId: '', startTime: '', endTime: '' })
      await loadAll()
    } catch (e) {
      setError(e.message)
    }
  }

  const remove = async (id) => {
    setError('')
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE' })
      if (!res.ok && res.status !== 204) throw new Error('No se pudo eliminar')
      await loadAll()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <section className="section">
      <div className="container grid" style={{ gridTemplateColumns: '1fr', gap: 16 }}>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Crear reserva</h2>
          {loading && <p className="muted">Cargando...</p>}
          {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}

          <form onSubmit={submit} className="grid" style={{ gap: 12, maxWidth: 560 }}>
            <label className="label">
              Usuario (demo)
              <input className="input" value={form.userId} onChange={(e)=>setForm({ ...form, userId: e.target.value })} />
            </label>
            <label className="label">
              Recurso
              <select className="select" required value={form.resourceId} onChange={(e)=>setForm({ ...form, resourceId: e.target.value })}>
                <option value="">Selecciona un recurso</option>
                {resources.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </label>
            <label className="label">
              Inicio (UTC)
              <input className="input" type="datetime-local" required value={form.startTime} onChange={(e)=>setForm({ ...form, startTime: e.target.value })} />
            </label>
            <label className="label">
              Fin (UTC)
              <input className="input" type="datetime-local" required value={form.endTime} onChange={(e)=>setForm({ ...form, endTime: e.target.value })} />
            </label>
            <div>
              <button type="submit" className="btn primary">Crear reserva</button>
            </div>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginTop: 0 }}>Listado</h3>
          <ul className="grid list">
            {bookings.map(b => (
              <li key={b.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div style={{ fontWeight: 800 }}>{resourceMap[String(b.resourceId)]?.name || `ID ${b.resourceId}`}</div>
                  <span className="badge info">{b.status}</span>
                </div>
                <div className="muted">Usuario: {b.userId}</div>
                <div className="muted">Desde: {new Date(b.startTime).toLocaleString()}</div>
                <div className="muted">Hasta: {new Date(b.endTime).toLocaleString()}</div>
                <button onClick={() => remove(b.id)} className="btn danger" style={{ marginTop: 8 }}>Cancelar</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}


