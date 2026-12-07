# Sistema-de-gesti-n-de-reservas

Sistema de gestión de reservas de coworking (**SmartBooking Coworking**) — Examen Final ISPC.

## Stack tecnológico

- **Backend:** Python, Django, Django REST Framework y MySQL.
- **Frontend:** Angular, TypeScript y Bootstrap.
- **Base de datos:** MySQL (`database/schema.sql` para crear la base y migraciones de Django para las tablas).

## Base de datos y verificación

1. Asegúrate de que el servicio local de MySQL esté encendido y crea la base de datos ejecutando `database/schema.sql` (crea la base `reserva` con `utf8mb4`).
2. Crea o revisa tu archivo `backend/.env` tomando como guía `backend/.env.example` (`DB_NAME=reserva`, usuario, contraseña, host y puerto, con `DJANGO_DEBUG=False` por defecto si no se define).
3. Desde la carpeta `backend/` (con el entorno virtual activado e instalando previamente las dependencias de la raíz), ejecuta:

```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r ..\requirements.txt
python manage.py check
python manage.py migrate
python manage.py test
Ejecución del proyecto
<<<<<<< HEAD
Backend
Bash


cd backend
python manage.py runserver
Frontend
Bash


=======

Backend
cd backend
python manage.py runserver

Frontend
>>>>>>> develop
cd frontend
npm install
npm start
Para compilar la versión de producción:

<<<<<<< HEAD
Bash

=======
>>>>>>> develop

npm run build
Cuenta administrativa inicial y control de roles
Por seguridad, el registro público (POST /api/usuarios/) siempre asigna el rol cliente —incluso si en la petición se envía otro rol— para evitar escaladas de privilegios no autorizadas. Además, las contraseñas se almacenan hasheadas con make_password y se validan con un mínimo de 8 caracteres tanto en el frontend como en el backend.

Cómo crear o promover el primer administrador
La primera cuenta con rol admin debe crearse o promoverse desde la consola de Django (o directamente en la base de datos), nunca desde el formulario público de registro:

Abre una terminal en la carpeta backend/ y activa tu entorno virtual (venv).

Ejecuta el siguiente comando en manage.py shell para crear un usuario administrador o promover una cuenta existente a rol="admin":

<<<<<<< HEAD
Bash

=======
>>>>>>> develop

python manage.py shell -c "from django.contrib.auth.hashers import make_password; from api.models import Usuario; u, created = Usuario.objects.get_or_create(email='admin@smartbooking.local', defaults={'nombre': 'Admin Coworking', 'telefono': '3511000001', 'password': make_password('AdminPass123!'), 'rol': 'admin'}); u.rol = 'admin'; u.save(update_fields=['rol']); print('Admin listo:', u.email, u.rol)"
Verificación del funcionamiento
Con cuenta admin: al iniciar sesión, el usuario puede acceder a la gestión de usuarios (/usuarios), listar cuentas, modificar roles o dar de baja usuarios, además de administrar reservas según los permisos configurados en la API y en las rutas protegidas de Angular.

Con cuenta cliente o registro nuevo: los usuarios registrados desde la interfaz reciben el rol cliente, no pueden acceder a funciones administrativas de gestión de usuarios ni modificar reservas ajenas.

Estructura del proyecto
Plaintext


Sistema-de-gesti-n-de-reservas/
├── backend/
│   ├── api/
│   │   ├── migrations/
│   │   ├── authentication.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── tests.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── backend/
│   │   ├── settings.py
│   │   └── urls.py
│   ├── .env.example
│   └── manage.py
├── database/
│   └── schema.sql
├── frontend/
│   └── src/
│       ├── app/
│       │   ├── components/
│       │   ├── services/
│       │   ├── app.html
│       │   ├── app.routes.ts
│       │   └── app.ts
│       └── environments/
├── img/
├── requirements.txt
<<<<<<< HEAD
└── README.md

### Pasos para aplicarlo y verificarlo

<Steps>
  <Step subtitle="1 min" title="Pegá y guardá el README.md">
    Abrí `README.md` en la raíz del proyecto, reemplazá su contenido por el bloque anterior y guardá el archivo con `Ctrl + S` en codificación UTF-8.
    *Verificación:* La vista previa de Markdown en VS Code muestra todos los encabezados, listas y bloques de código cerrados sin mezclarse con el texto siguiente.
  </Step>
  <Step subtitle="1 min" title="Verificá las rutas documentadas en el repositorio">
    Revisá que las carpetas mencionadas en **Estructura del proyecto** (`backend/api`, `database`, `frontend/src`, `img`, `requirements.txt`) coincidan con tu árbol actual.
    *Verificación:* Cada ruta listada en el árbol existe en el proyecto sin nombres desactualizados.
  </Step>
</Steps>

<FollowUp label="¿Querés que revisemos cómo dejar listos los diagramas en la Wiki o el merge final a main?" query="Sí, revisemos cómo organizar los diagramas en la Wiki de GitHub y hacer el merge final a main."/>
=======
└── README.md
>>>>>>> develop
