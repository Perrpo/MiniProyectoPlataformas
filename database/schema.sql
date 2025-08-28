-- Esquema SQL (orientado a PostgreSQL; válido con mínimos cambios en MySQL)

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('STUDENT','ADMIN')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS resource_types (
  id SERIAL PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS resources (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  resource_type_id INT NOT NULL REFERENCES resource_types(id),
  capacity INT,
  location VARCHAR(120),
  available BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT uq_resources_name UNIQUE (name)
);

CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  resource_id INT NOT NULL REFERENCES resources(id),
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'CONFIRMED',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT ck_time_valid CHECK (end_time > start_time)
);

-- Índices útiles para búsquedas por recurso y detección de solapes en aplicación
CREATE INDEX IF NOT EXISTS idx_bookings_resource_time
  ON bookings (resource_id, start_time, end_time);

-- Evita duplicados exactos (no evita solapes)
CREATE UNIQUE INDEX IF NOT EXISTS uq_booking_exact
  ON bookings (user_id, resource_id, start_time, end_time);


