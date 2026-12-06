# Análisis de faltantes — Examen Final con aplicación móvil

> Actualizado el 2026-12-04. Comparé el enunciado extendido de Android, seguridad y testing compartido en los adjuntos con el workspace y la información visible del repositorio GitHub.

## 1. Conclusión ejecutiva

**El proyecto todavía no cumple el examen extendido.** El repositorio contiene el sistema web de reservas (Angular + Django), pero no hay una aplicación Android en Java ni sus entregables obligatorios. Además, el enunciado indica que para la corrección solo se considera `main`: la rama remota `origin/main` actualmente contiene únicamente `README.md`, no el backend ni el frontend.

Hay una base reutilizable: la API y la base MySQL ya existen, se aplican algunas reglas de acceso y reservas, y las pruebas web/API pasan. Sin embargo, hace falta desarrollar la app móvil y preparar las evidencias específicas de seguridad, testing, accesibilidad, GitHub y publicación.

## 2. Estado por requisito

| Requisito | Estado | Qué encontré / qué falta |
|---|---|---|
| Rama considerada para la corrección | **No cumple — crítico** | `origin/main` está en el commit `1046829`; su árbol contiene solo `README.md`. El código de Django y Angular está en `develop`. El enunciado indica que solo se corrige `main`. |
| Aplicación Android en Java | **No cumple — crítico** | En el workspace no se encontraron archivos `.java`, `AndroidManifest.xml`, Gradle, `minSdk` ni proyecto Android. Tampoco una app SmartBooking móvil separada identificable. |
| APK en GitHub Releases | **No cumple — crítico** | La página de Releases del repositorio no tiene releases ni APK. |
| Backend Django y MySQL | **Parcialmente cumple / reutilizable** | Hay API DRF, ORM, modelos, serializadores, permisos y migraciones. Se requieren ajustes de negocio, autenticación, documentación y pruebas para el examen móvil. |
| CRUD móvil de reservas | **No cumple** | No existe app desde la que ejecutar el CRUD. El sistema web sí administra reservas. |
| Actividades Android solicitadas | **No cumple** | No existen `LoginActivity`, `RegistroActivity`, `HomeActivity`, `ReservasActivity`, `ReservaFormActivity`, `ReservaDetalleActivity`, `PerfilActivity`, `UsuariosActivity`, `SalaActivity` ni `ContactoActivity`. |
| Consumo de API con Retrofit/Volley y Gson/Moshi | **No cumple** | No hay cliente Android, modelos móviles, repositorios ni integración Retrofit/Volley. |
| Navegación, `Intent` y manejo de estados móvil | **No cumple** | No hay Activities ni flujo Android para navegación, extras, carga, lista vacía, errores de red o respuestas 400/401/403. |
| README requerido para la app | **No cumple** | El README actual documenta el proyecto web. No cubre JDK/Android SDK/API 21, configuración móvil, endpoints consumidos, APK, videos ni credenciales de demostración para la app. |
| Plan de seguridad y políticas | **No cumple** | No encontré una página de Ciberseguridad con política, riesgo, implementación, controles y responsables. |
| Testing móvil y accesibilidad | **No cumple** | No hay pruebas JVM, integración de red, UI instrumentada, E2E Android, recorrido TalkBack ni informe de accesibilidad. |
| Colección Postman/Newman | **No cumple** | No existe carpeta `tests/api/` ni colección Postman v2.1 / configuración de Newman. |
| Planilla y matriz de trazabilidad | **No cumple** | No encontré plan de pruebas, planilla con al menos 10 casos ni matriz que vincule Historia de Usuario → caso → test automatizado. |
| Reportes de bugs | **No cumple / falta evidencia** | Los Issues visibles son tareas del proyecto web. No se evidencian tres reportes con pasos, resultado esperado/obtenido, severidad, prioridad, evidencia y al menos uno de accesibilidad. |
| Issues con historias/tareas de la app | **Parcialmente cumple** | Hay 15 Issues cerrados, pero sus títulos y cuerpos corresponden principalmente al desarrollo web; no se observan historias `US`, tareas `TK`, códigos `AUT`/`ACC` ni criterios de aceptación móviles. |
| Milestone | **Parcialmente cumple** | Existen tres Milestones cerrados del trabajo web. Falta organizar el trabajo específico de la app móvil en su repositorio y release. |
| Kanban y flujo de trabajo | **No cumple / falta evidencia** | GitHub Projects del repositorio muestra cero proyectos. No se encontraron ramas `feature/*` ni Pull Requests desde features hacia `develop`. |
| Repositorio como organización / repositorio móvil | **No cumple según la consigna literal** | El repositorio inspeccionado pertenece a la cuenta personal `emilce2411`; no se encontró un repositorio SmartBooking Android vinculado. El enunciado pide gestionar el trabajo móvil desde el repositorio de la app. |
| Wiki | **Parcialmente cumple** | Ya hay páginas de Inicio, arquitectura, metodología y modelo de datos; la página de datos contiene los diagramas del proyecto web. Faltan las páginas/contenidos móviles, Ciberseguridad, Testing y Accesibilidad, además de capturas de Activities o enlace a Figma. |
| Demostración y sincronización | **No cumple todavía** | No se puede ejecutar ni mostrar el flujo desde Android. La API y web existentes sirven para comprobar sincronización cuando se construya la app. |
| Reglas de negocio | **Parcialmente cumple** | RN01, RN03, RN04 y RN05 están implementadas en parte del backend. RN02 (rechazar fechas/horarios pasados) no se valida en el backend. La reserva tampoco tiene el campo `motivo/observaciones`. |

## 3. Lo que ya se puede reutilizar

### Backend y sistema web existentes

- **API REST y ORM:** están presentes en `backend/api/` y `backend/backend/`.
- **Modelos:** `Usuario`, `Reserva` y `TokenUsuario` ya están definidos.
- **MySQL:** Django está configurado para usar MySQL; `database/schema.sql` crea la base y las migraciones Django crean las tablas.
- **Regla RN01 — superposición:** el serializer rechaza horarios que se superponen con reservas no canceladas.
- **Regla RN03 — hora fin posterior:** se valida en el serializer y en el flujo web.
- **Regla RN04/RN05 — propiedad y roles:** existen permisos para propietario/admin y el listado de reservas de un cliente se filtra por el usuario autenticado.
- **Registro/login y protección de contraseñas:** el registro asigna rol de cliente y almacena la contraseña con hash.
- **Secretos backend:** `SECRET_KEY` y credenciales de MySQL se leen del entorno; `DEBUG` es falso por defecto y CORS está limitado a orígenes locales.
- **Pruebas del proyecto web:** en la revisión anterior pasaron 14 pruebas del backend, 23 pruebas Angular y `npm run build`. Esto no sustituye las pruebas móviles ni sus evidencias exigidas.
- **Diagramas web:** existe DER local y la Wiki tiene una página de modelo de datos con modelo relacional e imágenes de diagramas.

Archivos de referencia: [models.py](../backend/api/models.py), [serializers.py](../backend/api/serializers.py), [views.py](../backend/api/views.py), [authentication.py](../backend/api/authentication.py), [settings.py](../backend/backend/settings.py), [schema.sql](../database/schema.sql), [README.md](../README.md).

### Endpoints existentes que se pueden adaptar

La API actual usa rutas como `POST /api/usuarios/` (registro), `POST /api/usuarios/login/`, `GET/POST /api/reservas/`, detalle CRUD `/api/reservas/{id}/` y `GET /api/reservas/disponibilidad/`. Los nombres de endpoints pueden variar según el examen, pero el README de la app y la colección Postman deben documentar las rutas reales. No existe una colección Postman/Newman que permita verificar ese contrato. DRF devuelve JSON y maneja códigos HTTP, pero no encontré un contrato documentado/pruebas que comprueben sistemáticamente 200, 201, 204, 400, 401, 403 y 404 ni que los errores tengan un formato uniforme que la app pueda mostrar. El serializer de usuarios y la ruta `/api/usuarios/{id}/` pueden servir de base para el perfil; la app móvil y su flujo todavía faltan.

## 4. Faltantes técnicos específicos

### A. Reglas de negocio y modelo de reserva

1. **RN02 — fechas y horarios pasados:** añadir validación obligatoria en el backend para rechazar reservas anteriores a la fecha/hora actual. La validación no debe depender solo del formulario Android.
2. **Motivo/observaciones:** agregar el campo a `Reserva`, serializer, migración, API y app si se conserva el requisito del formulario móvil.
3. **Perfil del usuario:** el ViewSet genérico de usuarios permite consultar/editar al propio usuario, pero falta completar y exponer el flujo de perfil en la app (`PerfilActivity`).
4. **Activar/desactivar usuarios:** el modelo `Usuario` no tiene estado de activación; el administrador solo puede cambiar el rol o eliminar cuentas. Agregar el estado y su endpoint/controles si se exige esa función.
5. **Confirmación de cancelación:** implementar en la app un diálogo previo a cancelar o eliminar una reserva.

### B. Autenticación y ciberseguridad

- **JWT o alternativa fundamentada:** el backend usa `TokenUsuario` propio y el encabezado `Authorization: Token ...`, no JWT/Bearer. La consigna acepta otro mecanismo si se justifica, pero hoy no hay una justificación de diseño en la documentación.
- **Ciclo de sesión:** el token actual no tiene expiración, refresh ni endpoint de logout que lo invalide. Implementar JWT con refresh/blacklist o diseñar y documentar una alternativa con expiración, renovación e invalidación.
- **Contraseña robusta:** frontend y backend exigen mínimo 8 caracteres; el requisito pide más de 8, composición alfanumérica y al menos un carácter especial. El serializer personalizado no aplica explícitamente todos los validadores de Django.
- **Almacenamiento móvil:** no existe app ni almacenamiento seguro del token con `EncryptedSharedPreferences`. La contraseña no debe guardarse en el dispositivo.
- **Configuración móvil:** no existe `local.properties`/`BuildConfig` para la URL base; la futura URL y cualquier clave de desarrollo deben mantenerse fuera del código versionado.
- **Bearer en Android:** el backend actual espera el esquema `Token`; la app requiere enviar `Bearer` según el enunciado, salvo que se adapte y documente un esquema compatible.
- **HTTPS / host de desarrollo:** no se encontró despliegue HTTPS ni configuración Android `network_security_config.xml` que limite tráfico en claro al host local.
- **Logs de seguridad:** no hay evidencia de logs para login fallido, accesos denegados y modificaciones administrativas, con usuario/acción/recurso/resultado y sin guardar secretos.
- **Plan y matriz de seguridad:** crear página Wiki que documente política, ataque que previene, implementación, control/frecuencia, responsable y relación entre requisitos funcionales y políticas.
- **Autorización existente:** los permisos de DRF y el filtrado por propietario son una base útil, pero hay que probarlos desde la API consumida por la app y documentar los resultados.

### C. Aplicación Android obligatoria

Crear el proyecto con Java, Android Studio y `minSdk 21` o superior. Como mínimo debe incluir:

1. Actividades indicadas en la consigna: login, registro, inicio, lista, formulario/detalle de reservas, perfil, usuarios admin, sala multimedia y contacto.
2. Retrofit o Volley, conversión JSON con Gson/Moshi, modelos y capa organizada (`ui`, `data/api`, `data/model`, `data/repository`, `utils`).
3. Navegación entre Activities, botón Back/Up y transferencia de IDs/objetos mediante `Intent`.
4. Interceptor que adjunte el token y tratamiento de 401 (volver al login), 403 (permiso denegado), 400 (errores de validación), red, carga y lista vacía.
5. Formularios con validación en la app, errores junto al campo y fechas válidas.
6. Diseño accesible y consistente; probar el flujo crítico con TalkBack y documentar el orden de lectura.
7. CRUD real de reservas contra la API, sin datos simulados, y confirmación de cancelación.
8. APK firmado (debug o release según consigna) publicado en GitHub Releases.

## 5. Faltantes de Testing y calidad

- **Plan de pruebas:** documentar alcance, requisitos cubiertos, tipos de prueba, entorno Android (versión/API/emulador), URL backend, herramientas, criterios de entrada/salida y riesgos.
- **Planilla con al menos 10 casos:** incluir negativos y al menos tres de seguridad, con ID, precondiciones, pasos, datos, resultados, estado, tipo, capa, automatización justificada y clase/método del test automatizado.
- **Trazabilidad:** vincular cada test con su caso y cada caso con una Historia de Usuario (`USxx`); usar IDs consistentes en Issues y Wiki.
- **Automatización móvil:** cubrir pruebas unitarias JVM, red (400/401/403/500/timeouts), contrato API, UI, smoke/E2E y accesibilidad según corresponda.
- **API Postman/Newman:** exportar colección v2.1 a `tests/api/`, separar auth/reservas/usuarios y ejecutar pruebas positivas y negativas.
- **Accesibilidad:** realizar recorrido manual TalkBack y pruebas automáticas/manuales; registrar resultados en `Accesibilidad.md` y Issues.
- **Bugs:** reportar como mínimo tres bugs en GitHub con etiquetas requeridas (incluido uno de accesibilidad), pasos, esperado/obtenido, severidad, prioridad y evidencia.
- **Resultados/evidencia:** documentar comandos, salidas, reportes y frecuencia/responsable de los casos de seguridad. Las pruebas web actuales no reemplazan estos entregables móviles.

## 6. Faltantes de GitHub, README y Wiki

### Git y gestión

- La rama remota `develop` contiene el proyecto web; `origin/main` solo tiene `README.md`. La consigna dice que la corrección considera `main`, por lo que la app completa y sus entregables deben llegar a esa rama según el flujo solicitado.
- El historial visible tiene commits progresivos, pero no hay ramas `feature/*` ni Pull Requests. Crear ramas por funcionalidad y PRs hacia `develop`, con descripción y checklist de autorrevisión.
- La configuración backend lee secretos desde variables de entorno, pero falta auditar explícitamente el historial completo para demostrar que no se versionaron credenciales, tokens ni claves.
- Crear tablero con columnas **Product Backlog → To Do → In Progress → Testing (QA) → Done** y gestionar los Issues allí.
- Crear Issues para historias `US`, tareas `TK`, pruebas `AUT`/`ACC` y bugs con etiquetas `app`, `backend`, `seguridad`, `automatización`, `accesibilidad` y `bug`.
- El repositorio está bajo la cuenta personal `emilce2411`; confirmar la expectativa del curso sobre alojarlo en una Organización.
- No se encontró una GitHub Release con APK.
- En los commits publicados revisados, autor y committer aparecen como la cuenta del estudiante. Esto no confirma por sí solo la lista de colaboradores ni la autoría material del código; verificar la configuración de colaboradores y poder explicar el código.

### README de la aplicación móvil

El README actual describe el sitio web, pero falta adaptarlo o crear el README del repositorio móvil con:

- relación entre la app Android y el backend/sistema web;
- JDK, Android Studio/SDK, `minSdk`, configuración local sin secretos y ejecución;
- endpoints realmente consumidos y esquema de autenticación;
- estructura de paquetes;
- comandos para pruebas Android, Newman y backend;
- enlaces a APK, videos y documentación de seguridad/testing/accesibilidad;
- credenciales de demostración no reales para el tribunal.

### Wiki

Las páginas actuales cubren sistema web, arquitectura, modelo de datos y metodología. Añadir y completar:

- **Inicio:** enlaces a los repositorios y documentos externos accesibles.
- **Diseño:** diagramas actualizados y capturas de Activities o Figma.
- **Ciberseguridad:** plan, matriz requisito↔política, logs, tests y enlaces de evidencia.
- **Testing.md:** plan, estrategia/pirámide, comandos Gradle/Newman, resultados, planilla y matriz de trazabilidad.
- **Accesibilidad.md:** evaluación manual/automática y Issues asociados.

## 7. Orden recomendado de trabajo

### Prioridad 0 — Rama y aplicación entregable

1. Crear/desarrollar la app Android Java y conectar el backend.
2. Implementar el flujo de administrador y cliente descrito en la consigna.
3. Generar y probar el APK en emulador o dispositivo.
4. Verificar que la rama que se entrega (`main`, según el enunciado) contenga el proyecto completo, no solo el README.

### Prioridad 1 — Reglas, autenticación y seguridad

5. Implementar RN02 en backend y el campo motivo/observaciones.
6. Decidir JWT o alternativa; implementar expiración, refresh, logout e invalidación.
7. Fortalecer política de contraseña y almacenamiento móvil del token.
8. Implementar auditoría/logs y escribir el Plan de Seguridad en Wiki.
9. Completar activar/desactivar usuario y el perfil móvil.

### Prioridad 2 — Testing y flujo GitHub

10. Crear historias, tareas, casos de prueba y bugs con IDs/etiquetas requeridas.
11. Crear tablero Kanban, ramas feature y PRs hacia develop.
12. Preparar plan de pruebas, planilla de 10+ casos, matriz de trazabilidad y colección Postman/Newman.
13. Ejecutar pruebas de API, Android, accesibilidad y flujos E2E; guardar evidencia.

### Prioridad 3 — Entrega y defensa

14. Completar README y páginas faltantes de la Wiki.
15. Publicar APK en GitHub Releases y agregar enlaces a videos/evidencias.
16. Ensayar login/registro, gestión de usuarios, CRUD de reservas, error de permisos y sincronización app ↔ backend ↔ web.
17. Confirmar asistencia/evidencia de las dos instancias obligatorias de consulta; esto no se puede comprobar en el código.

## 8. Resultado final

La API y el sistema web ofrecen una base reutilizable, pero **el proyecto actual no es suficiente para el examen extendido**. Los bloqueantes son la ausencia de la app Android Java, la ausencia de APK/release y que `main` —la rama que el enunciado señala para corrección— contiene solo el README. También faltan el plan de seguridad, pruebas y trazabilidad móvil, accesibilidad y los entregables de GitHub específicos de la app.
