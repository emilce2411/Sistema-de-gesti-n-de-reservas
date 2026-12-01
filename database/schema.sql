-- Base de datos de referencia para SmartBooking Coworking (MySQL).
-- Las tablas reales (api_usuario, api_reserva) se crean y actualizan mediante migraciones de Django:
--   python manage.py migrate

CREATE DATABASE IF NOT EXISTS reserva
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;