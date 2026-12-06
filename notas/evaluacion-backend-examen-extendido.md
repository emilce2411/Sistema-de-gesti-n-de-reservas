# Evaluación del backend — Examen Final extendido

> Actualizado el 2026-12-04. Alcance: backend/API Django REST Framework, reglas de negocio, MySQL, seguridad del servidor y pruebas/documentación de API. No se evalúa la implementación Android, sus Activities, interfaz ni almacenamiento en el dispositivo.

## 1. Resultado ejecutivo

**El backend sirve como base, pero cumple parcialmente el enunciado extendido.** Están implementados Django REST Framework, ORM, modelos, serializadores, ViewSets, rutas, permisos, migraciones y varias pruebas de seguridad/negocio. La configuración MySQL usa variables de entorno y CORS está limitado a orígenes locales.

Los faltantes principales son: rechazo de fechas pasadas (RN02), motivo/observaciones, política de contraseña más fuerte, sesiones con expiración/refresh/logout o una alternativa fundamentada, logs de auditoría, plan de seguridad, pruebas API con Postman/Newman y contrato documentado de endpoints/respuestas.

## 2. Matriz de requisitos del backend

| Requisito | Estado | Análisis |
|---|---|---|
| Django REST Framework, ORM, Models, Serializers, Views/ViewSets, Routers | **Cumple** | Implementados en `backend/api/`, con `DefaultRouter` y modelos Django. |
| Migraciones y persistencia relacional | **Cumple en código** | Hay migraciones `0001`–`0004`; `Reserva` se relaciona con `Usuario` y protege la referencia con `PROTECT`. Django está configurado para MySQL. |
| Registro e inicio de sesión | **Cumple parcialmente** | Existen `POST /api/usuarios/` y `POST /api/usuarios/login/`. No coinciden literalmente con `/api/auth/register/` y `/api/auth/login/`, pero la consigna permite variar nombres; deben documentarse y consumirse correctamente. |
| Renovación de sesión y logout | **No cumple** | No existen endpoints de refresh/logout ni invalidación de sesión. El token actual no expira. |
| Token JWT o alternativa justificada | **Parcial / no documentado** | Se usa un token propio `TokenUsuario`; la consigna permite otra alternativa si se fundamenta. No encontré una justificación formal ni expiración, renovación o revocación del token. |
| Perfil propio | **Parcialmente cumple** | `GET/PATCH /api/usuarios/{id}/` permite trabajar sobre el propio usuario bajo permisos; no hay una ruta `/api/perfil/` dedicada, pero la consigna permite nombres distintos. |
| Gestión administrativa de usuarios | **Parcialmente cumple** | Admin puede listar, cambiar roles y eliminar usuarios. No existe campo ni endpoint para activar/desactivar cuentas. |
| CRUD de reservas | **Cumple en la API** | `ModelViewSet` ofrece listado, alta, detalle, modificación y eliminación; el acceso por propietario/admin está controlado. |
| Asignación de una reserva creada por admin | **Parcial** | El serializer permite asociar un ID de cliente, pero el backend no exige destinatario para admins: si no se envía, `perform_create()` termina asignando la reserva al propio admin. Además, el campo heredado `cliente_nombre` puede resolver cualquier usuario por nombre o crear un usuario sintético. |
| RN01 — evitar reservas superpuestas | **Cumple** | `ReservaSerializer.validate()` detecta solapamientos con reservas que no estén canceladas. Hay pruebas de solapamiento. |
| RN02 — rechazar fecha/hora pasada | **No cumple** | No encontré validación en serializer/vista que rechace fechas u horarios pasados. Debe validarse en el backend, además de cualquier control en cliente. |
| RN03 — hora fin posterior a hora inicio | **Cumple** | Está validado en el serializer y en la ruta de disponibilidad. |
| RN04 — cliente solo accede a sus reservas | **Cumple en código y pruebas** | El queryset filtra por usuario y los permisos de objeto impiden consultar/modificar reservas ajenas. |
| RN05 — solo admin gestiona usuarios y ve terceros | **Cumple parcialmente** | Hay permisos de administrador y protección por propietario. Falta completar el caso activar/desactivar usuario. |
| Campo `motivo/observaciones` de reserva | **No cumple** | El modelo y serializer de `Reserva` solo tienen usuario, fecha, horas y estado. |
| Respuestas JSON y códigos HTTP | **Parcialmente cumple** | DRF devuelve JSON y usa códigos estándar, pero no hay una matriz/contrato que demuestre sistemáticamente 200, 201, 204, 400, 401, 403 y 404 para todos los casos. |
| Errores estructurados y consumibles | **Parcialmente cumple** | DRF y los serializers producen errores JSON por campo; algunas vistas responden con `error` y otras con `detail`. Conviene normalizar/documentar el formato que debe mostrar el cliente. |
| Script de base de datos | **Parcial** | `database/schema.sql` crea la base `reserva`; las tablas se crean con migraciones Django. Si se agregan `motivo` u otros campos, generar migración y actualizar el DER/modelo relacional y cualquier script requerido. |
| Colección Postman v2.1 + Newman | **No cumple** | No existe `tests/api/` ni colección Postman/Newman con carpetas para auth, reservas y usuarios. |
| Planilla y trazabilidad de pruebas | **No cumple como entregable** | Hay pruebas automatizadas Python, pero no encontré plan de pruebas, mínimo 10 casos en plantilla ni matriz Historia → Caso → Test con IDs `AUT-*`/`ACC-*`. |
| Plan de seguridad y tabla requisito↔política | **No cumple** | No aparece en la Wiki una página de Ciberseguridad con riesgos, políticas, implementación, controles, responsables y evidencia. |
| Logs de seguridad/auditoría | **No cumple** | No encontré logging para intentos de login fallidos, accesos denegados ni modificaciones administrativas. |
| Secretos y configuración segura | **Cumple parcialmente** | `SECRET_KEY` y credenciales DB se leen del entorno, `DEBUG` es falso por defecto y CORS está restringido a `localhost:4200`/`127.0.0.1:4200`. Falta desplegar con HTTPS o documentar/configurar el entorno local y auditar explícitamente el historial para descartar secretos. |
| Backend accesible por HTTPS | **No verificable / no implementado** | No encontré evidencia de un backend desplegado con HTTPS. Es deseable como despliegue; para la política local se debe documentar la justificación y las restricciones del cliente. |
| Throttling de login | **No implementado (deseable)** | No encontré limitación de intentos en DRF. |
| Documentación de API | **No cumple completamente** | El README no documenta el contrato completo para la app. La Wiki de arquitectura tiene rutas desactualizadas o incompletas; por ejemplo, `/api/login/` no coincide con `/api/usuarios/login/` y aparece `/api/reservas//` sin `{id}`. |

## 3. Evidencia del código existente

### Componentes que sí están

- **Modelos:** [models.py](../backend/api/models.py) contiene `Usuario`, `Reserva` y `TokenUsuario`.
- **API y permisos:** [views.py](../backend/api/views.py) contiene `UsuarioViewSet`, `ReservaViewSet`, permisos por rol/propietario, disponibilidad y manejo de errores.
- **Serialización/validación:** [serializers.py](../backend/api/serializers.py) implementa validación de contraseñas, horarios y solapamientos, además de serializar el propietario de la reserva.
- **Autenticación:** [authentication.py](../backend/api/authentication.py) valida un token propio enviado como `Authorization: Token <key>`.
- **Configuración:** [settings.py](../backend/backend/settings.py) usa variables de entorno para `SECRET_KEY` y credenciales MySQL; `DEBUG` tiene valor seguro por defecto y CORS permite solo los orígenes locales configurados.
- **Pruebas:** [tests.py](../backend/api/tests.py) incluye autenticación, permisos, contraseñas, solapamiento y asignación de reservas. La última ejecución registrada pasó **14 pruebas del backend**.

## 4. Faltantes de seguridad del backend

### Contraseñas

El serializer personalizado rechaza contraseñas de menos de 8 caracteres. La consigna pide **más de 8 caracteres**, composición alfanumérica y al menos un carácter especial. Aunque `AUTH_PASSWORD_VALIDATORS` está declarado en `settings.py`, el `UsuarioSerializer.validate_password()` no llama explícitamente a los validadores de Django; por eso no debe asumirse que esa política se aplica al modelo personalizado. Implementar y probar la política exigida en el backend, no solo en el formulario.

### Autenticación y sesiones

El token actual se crea una vez por usuario y la tabla solo registra clave/fecha de creación; no tiene expiración. No hay refresh ni logout que lo invalide. Elegir una de estas opciones:

1. Implementar JWT con access/refresh, expiración y blacklist/logout; o
2. Mantener el token propio solo si se justifica formalmente y se agrega expiración, renovación, revocación y pruebas de sesión.

El backend actual espera el esquema `Token`, mientras el enunciado de la app indica `Bearer`. Acordar un solo contrato, adaptarlo y documentarlo antes de integrar el cliente.

### Autorización y auditoría

- **Autorización por roles/propiedad:** ya hay una base válida y pruebas para acceso sin token, usuario intentando operar sobre reservas ajenas y permisos administrativos.
- **Logs faltantes:** agregar registros con fecha/hora, actor o identificador, acción, recurso y resultado para login fallido, denegación 403 y modificaciones administrativas. Nunca registrar contraseñas, tokens ni datos personales innecesarios.
- **Evidencia faltante:** crear al menos tres casos de seguridad con ID, resultado, frecuencia y responsable; vincularlos a los tests y al Plan de Seguridad publicado en Wiki.

### Integridad al asignar reservas

Aunque el formulario web actualizado envía el ID de cliente, la API debe proteger también las solicitudes directas:

- En `ReservaViewSet.perform_create()`, si el solicitante es admin y no envía un cliente válido, actualmente se guarda la reserva a nombre del propio administrador. En vez de eso, responder con un error de validación.
- `ReservaSerializer` limita la relación por ID a usuarios `cliente`, pero aún conserva `cliente_nombre` y `_resolver_usuario()`. Esa ruta busca nombres sin limitar el rol y crea una cuenta sintética si no encuentra coincidencia. Conviene deprecarla/eliminarla o restringirla, para que las reservas siempre apunten a una cuenta cliente existente.
- Agregar pruebas para admin sin destinatario, ID de admin, cliente inexistente y asignación correcta a cliente.

## 5. Pruebas que existen y las que faltan

### Ya existe

La suite [tests.py](../backend/api/tests.py) prueba, entre otros puntos:

- endpoints protegidos sin token;
- rol cliente y limitación de acceso a recursos ajenos;
- elevación de rol;
- creación de reservas y asignación al cliente seleccionado;
- contraseña corta;
- horarios superpuestos y orden de horas.

En la última ejecución observada, `python manage.py test api` terminó con 14 pruebas aprobadas.

### Falta para cumplir el examen

1. Validar RN02: reserva en fecha pasada rechazada.
2. Probar asignación segura y obligatoria de destinatario en reservas administrativas.
3. Probar expiración, refresh, logout e invalidación del token (cuando se implementen).
4. Probar formatos/códigos de error requeridos y el formato JSON que consumirá la app.
5. Agregar pruebas para `motivo/observaciones` y activar/desactivar usuarios, si se incorporan.
6. Exportar colección Postman v2.1 a `tests/api/`, organizarla por recurso y ejecutarla con Newman.
7. Documentar plan de pruebas, 10+ casos, tres pruebas de seguridad, resultados y matriz de trazabilidad. Los tests Django existentes no sustituyen esos documentos.

## 6. Orden recomendado

1. Implementar RN02 en serializer/vista y agregar su prueba.
2. Incorporar `motivo/observaciones` al modelo, serializer, migración y documentación de datos.
3. Definir la política de contraseña requerida y validarla en el serializer con pruebas.
4. Elegir JWT o alternativa fundamentada; implementar expiración, refresh y logout/revocación.
5. Añadir la función de activar/desactivar usuarios si se mantiene el requisito de administración.
6. Añadir logs de seguridad y pruebas que demuestren que registran los eventos requeridos sin exponer secretos.
7. Normalizar/documentar endpoints, códigos HTTP y errores; corregir la Wiki de API.
8. Crear colección Postman/Newman, plan de pruebas, planilla de casos y matriz de trazabilidad.
9. Publicar el Plan de Seguridad y la matriz requisito↔política en la Wiki.
10. Auditar que `.env`, claves y credenciales no estén versionados; usar HTTPS o documentar la configuración estrictamente local.

## 7. Conclusión

**El backend cumple la estructura técnica y varias reglas esenciales, pero no cumple todavía los requisitos completos de seguridad y testing del examen extendido.** RN01, RN03, RN04 y buena parte de RN05 están cubiertas; RN02, la política robusta de contraseñas, el ciclo completo de sesión, auditoría/logs, documentación de seguridad y pruebas Postman/Newman son faltantes confirmados. La base actual permite implementar esos cambios sin rehacer toda la API.
