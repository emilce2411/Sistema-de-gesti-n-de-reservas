# Sistema-de-gesti-n-de-reservas

Sistema de gestión de reservas de coworking (SmartBooking Coworking) — Examen Final ISPC.

## Stack tecnológico

* **Backend:** Python, Django, Django REST Framework y MySQL.
* **Frontend:** Angular, TypeScript y Bootstrap.
* **Base de datos:** MySQL (`database/schema.sql` para crear la base y migraciones de Django para las tablas).

## Base de datos y verificación

1. Asegúrate de que el servicio local de MySQL esté encendido y crea la base de datos ejecutando `database/schema.sql` (crea la base `reserva` con `utf8mb4`).
2. Verifica las variables de entorno en `backend/.env` (`DB_NAME=reserva`, usuario, contraseña, host y puerto).
3. Desde la carpeta `backend/` (con el entorno virtual activado), ejecuta:

```bash
python manage.py check
python manage.py migrate
python manage.py test

Ejecución del proyecto 

Backend
cd backend
python manage.py runserver 

Frontend
cd frontend
npm install
npm start

Para compilar la versión de producción:

npm run build