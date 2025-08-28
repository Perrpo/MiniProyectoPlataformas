const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Datos en memoria (demo)
const resourceTypes = [
  { id: 1, name: 'Sala de estudio' },
  { id: 2, name: 'Proyector' },
  { id: 3, name: 'Laboratorio' },
];

const resources = [
  { id: 1, name: 'Sala A-101', resourceTypeId: 1, capacity: 6, location: 'Edificio A', available: true },
  { id: 2, name: 'Proyector P-01', resourceTypeId: 2, capacity: null, location: 'Biblioteca', available: true },
  { id: 3, name: 'Lab Computo L-1', resourceTypeId: 3, capacity: 20, location: 'Edificio C', available: false },
];

let bookings = [
  // { id: 1, userId: 1, resourceId: 1, startTime: '2025-09-01T10:00:00Z', endTime: '2025-09-01T12:00:00Z', status: 'CONFIRMED', createdAt: '2025-08-28T10:00:00Z' }
];

// Health
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'reservas-campus-backend', timestamp: new Date().toISOString() });
});

// Resources
app.get('/api/resources', (_req, res) => {
  const data = resources.map(r => ({
    ...r,
    type: resourceTypes.find(t => t.id === r.resourceTypeId)?.name || 'Desconocido'
  }));
  res.json(data);
});

// Bookings
app.get('/api/bookings', (_req, res) => {
  res.json(bookings);
});

app.post('/api/bookings', (req, res) => {
  const { userId, resourceId, startTime, endTime } = req.body || {};

  if (!userId || !resourceId || !startTime || !endTime) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }

  // Validación de existencia
  const resource = resources.find(r => r.id === Number(resourceId));
  if (!resource) {
    return res.status(404).json({ error: 'Recurso no encontrado' });
  }

  // Validación básica de solapamiento (en memoria)
  const start = new Date(startTime).getTime();
  const end = new Date(endTime).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
    return res.status(400).json({ error: 'Rango de fechas inválido' });
  }

  const overlap = bookings.some(b => {
    if (b.resourceId !== Number(resourceId)) return false;
    const bs = new Date(b.startTime).getTime();
    const be = new Date(b.endTime).getTime();
    return Math.max(bs, start) < Math.min(be, end);
  });
  if (overlap) {
    return res.status(409).json({ error: 'Conflicto: existe una reserva solapada' });
  }

  const newBooking = {
    id: bookings.length ? Math.max(...bookings.map(b => b.id)) + 1 : 1,
    userId: Number(userId),
    resourceId: Number(resourceId),
    startTime: new Date(start).toISOString(),
    endTime: new Date(end).toISOString(),
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  res.status(201).json(newBooking);
});

app.delete('/api/bookings/:id', (req, res) => {
  const id = Number(req.params.id);
  const exists = bookings.some(b => b.id === id);
  if (!exists) return res.status(404).json({ error: 'Reserva no encontrada' });
  bookings = bookings.filter(b => b.id !== id);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`[backend] Servidor escuchando en http://localhost:${port}`);
});


