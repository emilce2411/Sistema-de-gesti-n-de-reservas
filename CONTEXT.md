# Contexto del proyecto: Gestión de reservas SmartBooking Coworking
> Generado el 2026-12-06. Si cambia sustancialmente el código, regenerar.

## 1. Resumen
Aplicación web académica para gestionar una sala única de coworking. Permite registro e inicio de sesión, administración de usuarios y roles, altas/modificaciones/cancelaciones/bajas de reservas, consulta de disponibilidad y visualización de las reservas propias. El backend usa Django REST Framework con MySQL y el frontend es una SPA Angular standalone con Bootstrap.

## 2. Mapa del repositorio
```text
.
├── README.md                         # Guía breve de instalación y uso
├── requirements.txt                  # Dependencias Python fijadas
├── database/schema.sql               # Crea la base MySQL; las tablas las crean las migraciones
├── backend/
│   ├── manage.py                     # Entrada CLI de Django
│   ├── .env.example                  # Plantilla de variables de entorno
│   ├── backend/
│   │   ├── settings.py               # Base de datos, CORS, DRF y seguridad
│   │   ├── urls.py                   # /admin/ y /api/
│   │   └── wsgi.py, asgi.py
│   └── api/
│       ├── models.py                 # Usuario, Reserva y TokenUsuario
│       ├── serializers.py            # Validación y serialización
│       ├── views.py                  # ViewSets, permisos y acciones
│       ├── authentication.py         # Autenticación por token propio
│       ├── urls.py                   # Router REST
│       ├── tests.py                  # Pruebas APITestCase
│       └── migrations/
└── frontend/
    ├── package.json                  # Scripts y dependencias npm
    ├── angular.json                  # Build, serve y unit-test
    └── src/app/
        ├── app.routes.ts             # Rutas y guards
        ├── app.config.ts             # Router y interceptor HTTP
        ├── services/api.ts           # Contratos y cliente HTTP
        ├── services/auth.ts          # Usuario y token en localStorage
        ├── services/auth.interceptor.ts
        └── components/               # login, registro, reservas, usuarios y admin
```

## 3. Stack tecnológico
| Capa | Tecnología | Versión declarada | Evidencia |
|---|---|---|---|
| Backend | Python | No determinada | No fijada en manifiestos |
| Backend | Django | 6.1.3 | `requirements.txt` |
| API | Django REST Framework | 3.18.3 | `requirements.txt` |
| CORS | django-cors-headers | 4.9.0 | `requirements.txt`, `backend/backend/settings.py` |
| Base de datos | MySQL / mysqlclient | mysqlclient 2.3.1; servidor no determinado | `backend/backend/settings.py`, `requirements.txt` |
| Frontend | Angular | ^21.2.0 | `frontend/package.json` |
| Lenguaje | TypeScript | ~5.9.2 | `frontend/package.json`, `frontend/tsconfig.json` |
| UI | Bootstrap | ^5.3.9 | `frontend/package.json`, `frontend/angular.json` |
| Pruebas frontend | Vitest + jsdom | ^4.0.8 / ^28.0.0 | `frontend/package.json`, `frontend/angular.json` |
| Gestores | pip y npm | npm 11.9.0 declarada | `requirements.txt`, `frontend/package.json` |

## 4. Comandos

### Backend
Desde la raíz:
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```
Desde `backend/`:
```powershell
python manage.py check
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
python manage.py test
```
Definir las variables descritas en `backend/.env.example`.

### Frontend
Desde `frontend/`:
```powershell
npm install
npm start
npm run build
npm test
npm run watch
```
No hay script de lint.

## 5. Backend
- **Arquitectura:** proyecto Django modular con una aplicación `api`; separación en modelos, serializers, ViewSets, router y autenticación personalizada.
- **Entrada:** `backend/manage.py`; configuración en `backend/backend/settings.py`; WSGI/ASGI disponibles.
- **API:** prefijo `/api/`, generado por `DefaultRouter` en `backend/api/urls.py`.
  - `POST /api/usuarios/login/`: busca por email o nombre, valida contraseña hasheada y crea/recupera `TokenUsuario`; devuelve token y usuario.
  - `GET/POST /api/usuarios/`: el admin puede listar/crear; el registro público se fuerza a rol `cliente`.
  - `GET/PATCH/DELETE /api/usuarios/{id}/`: operaciones según permisos; los clientes solo acceden a sí mismos.
  - `GET/POST /api/reservas/`: el cliente solo ve las suyas; el admin puede filtrar con `?usuario_id=<id>`.
  - `GET/PATCH/DELETE /api/reservas/{id}/`: admin o dueño según permisos por objeto.
  - `GET /api/reservas/disponibilidad/?fecha=...&hora_inicio=...&hora_fin=...`: informa si existe conflicto.
  - `GET/POST /admin/`: administración Django estándar.
- **Modelo:** `Usuario` tiene nombre, email único, teléfono, contraseña, rol (`cliente`/`admin`); `Reserva` tiene usuario, fecha, horas y estado; `Reserva.usuario` usa `PROTECT`; `TokenUsuario` es token persistido uno a uno. Fuente: `backend/api/models.py`.
- **Migraciones:** disponibles en `backend/api/migrations/`; las tablas no se crean por `database/schema.sql`, solo la base.
- **ORM/validación:** solapamientos y rango horario se validan en `ReservaSerializer`; disponibilidad usa la misma semántica de intervalos en `ReservaViewSet`.
- **Asignación admin:** `ReservasComponent` carga usuarios con rol cliente y envía `usuario=<id>`; el backend acepta ese ID solo si pertenece a un cliente. El cliente que crea una reserva se fuerza a sí mismo en `perform_create`.
- **Autenticación:** cabecera `Authorization: Token <clave>`, implementada por `UsuarioTokenAuthentication`; no usa el usuario estándar de Django ni JWT.
- **Permisos:** `EsAdmin`, `EsMismoUsuarioOAdmin` y `EsDuenoReservaOAdmin` en `backend/api/views.py`; login y registro permiten acceso público mediante `AllowAny`.
- **Contraseñas:** el registro usa `make_password`; Django declara validadores estándar en settings, pero `UsuarioSerializer` valida explícitamente solo mínimo de 8.
- **Errores:** DRF devuelve errores por campo; `handle_exception` convierte `DatabaseError` de reservas a 500; conflictos de eliminación de usuario usan 409.
- **CORS:** solo `http://localhost:4200` y `http://127.0.0.1:4200` están permitidos.
- **Variables:** `DJANGO_SECRET_KEY`, `DJANGO_DEBUG`, `DJANGO_ALLOWED_HOSTS`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`. Evidencia: `backend/.env.example`, `backend/backend/settings.py`.
- **Pruebas:** `backend/api/tests.py` usa `APITestCase`; cubre token/login, registro, roles, permisos, reservas propias/ajenas y solapamientos.

## 6. Frontend
- **Estructura:** componentes standalone bajo `frontend/src/app/components/`; cliente HTTP y sesión bajo `frontend/src/app/services/`; router y configuración en `app.routes.ts` y `app.config.ts`.
- **Rutas:** `/login`, `/registro`, `/reservas` (admin), `/usuarios` (admin), `/usuario` (no admin); rutas desconocidas vuelven a login.
- **Reservas:** el admin selecciona cliente desde un desplegable cargado por `getUsuarios()` y filtrado por rol `cliente`; crea, modifica, cancela y elimina reservas. Evidencia: `frontend/src/app/components/reservas/reservas.ts` y `.html`.
- **Usuarios:** el administrador lista cuentas, cambia roles y elimina usuarios sin reservas; el componente cliente consulta disponibilidad y reserva para sí mismo.
- **Estado:** el estado vive en componentes y servicios; no hay store global.
- **Datos:** `ApiService` usa `HttpClient`, `Observable` y tipados manuales; URL actual `http://127.0.0.1:8000/api` en `frontend/src/environments/environment.ts`.
- **Auth:** `AuthService` guarda usuario y token en `localStorage`; `authInterceptor` agrega `Authorization: Token <token>` a peticiones protegidas y limpia sesión ante 401.
- **Formularios:** Angular Reactive Forms para login, registro y reservas; validaciones en componente y backend. Textos en español.
- **UI:** Bootstrap 5.3 y CSS propio responsive, incluyendo vistas móviles.
- **Pruebas:** specs junto a componentes y servicios; ejecutadas con `npm test` mediante Angular unit-test/Vitest.
- **Producción:** no existe configuración environment de producción ni replacement en `angular.json`; la URL local se conserva en builds.

## 7. Integración backend-frontend
- Login obtiene `{ token, usuario }` y Angular guarda ambos en `localStorage`.
- Después se agrega el token mediante `auth.interceptor.ts`; el usuario/rol almacenado controla rutas, pero el backend conserva la autorización real.
- Contratos manuales: `Usuario`, `ReservaPayload`, `Reserva` y `LoginResponse` en `frontend/src/app/services/api.ts`, equivalentes aproximados a los serializers Django. No hay OpenAPI/Swagger ni tipos generados.
- El cliente crea reservas enviando su propio `usuario`; el backend vuelve a asignar la reserva al usuario autenticado aunque el cliente envíe otro ID.
- Fechas: `YYYY-MM-DD`; horas normalizadas a `HH:MM:SS` por componentes; el backend rechaza hora final menor o igual.
- El admin carga todos los usuarios pero filtra en el componente la lista del desplegable de reservas a rol cliente.

## 8. Convenciones y patrones
- Python usa clases `PascalCase` y campos/métodos `snake_case`; modelos/serializers en archivos separados dentro de `backend/api/`.
- Angular usa componentes standalone, nombres españoles y archivos sin sufijo `.component`/`.service`; ejemplos en `frontend/src/app/components/reservas/` y `frontend/src/app/services/`.
- Agregar entidad/API: model → migration → serializer → ViewSet → router, y mantener tipos/métodos en `frontend/src/app/services/api.ts`.
- Al modificar modelos: crear migración, revisar, migrar y actualizar contratos del frontend.
- Preferir validación reutilizable en serializers; los controles Angular son UX, no autorización.
- TypeScript usa modo estricto; Prettier usa 2 espacios y comillas simples según `frontend/.prettierrc`.
- Rama local observada: `develop`; no se encontró una convención formal de commits en archivos consultados.

## 9. Reglas para agentes de IA
### Hacer
- Mantener sincronizados modelo, serializer, ViewSet y contratos TypeScript.
- Ejecutar `python manage.py check` y `python manage.py test` tras cambios backend.
- Ejecutar `npm run build` y `npm test` tras cambios Angular.
- Generar/migrar cuando cambien modelos MySQL.
- Validar permisos por servidor y no usar `localStorage` como única autorización.
- Mantener la asignación de reservas al cliente seleccionado o al usuario autenticado según el rol.
- Consultar `backend/.env.example` para nombres de variables, sin incorporar secretos.

### No hacer
- No confiar en guards Angular, campos `rol` o usuario de localStorage como protección real.
- No exponer acciones administrativas sin `EsAdmin` o permiso equivalente.
- No permitir que un cliente especifique otro propietario mediante `usuario` en una reserva.
- No editar migraciones aplicadas sin una migración correctiva.
- No usar `database/schema.sql` como esquema completo: las tablas y cambios están en migraciones.
- No añadir secretos a código, documentación o control de versiones.
- No describir `Usuario` de la app como `django.contrib.auth.User`; son modelos distintos.

## 10. Riesgos, deuda técnica y puntos no determinados
- No hay expiración, refresh, logout/revocación ni anulación de `TokenUsuario`; el token persistido permanece hasta borrado manual/compartido.
- No se encontró logging de autenticación fallida, accesos denegados ni cambios administrativos.
- No hay rate limiting ni protección CSRF para el flujo de token personalizado.
- El admin puede dejar sin destinatario una reserva si se omite `usuario`; el backend deberá decidir si rechaza payloads administrativos sin cliente o asignar explícitamente.
- `cliente_nombre` aún puede resolver por nombre o crear un usuario sintético; el flujo Angular actual ya utiliza `usuario=<id>`.
- Falta validar fechas pasadas y modelo/constraint para `motivo/observaciones` si fueran requisitos externos.
- `UsuarioSerializer.update()` permite cambios parciales; conviene impedir borrado/cambios peligrosos adicionales y documentar políticas.
- `database/schema.sql` solo crea la base; no contiene tablas ni datos.
- No hay Docker, Compose, workflows CI, OpenAPI/Swagger, entorno Angular de producción ni `.env.example` versionado en Git debido a reglas actuales.
- No se encontró configuración `LOGGING` explícita en settings.
- No determinado: versión exacta de Python y servidor MySQL, URL de despliegue, política final de caducidad de tokens, proveedor de hosting y ejecución real de pruebas en cada entorno.

## 11. Notas del equipo
- (Sin notas adicionales configuradas)
