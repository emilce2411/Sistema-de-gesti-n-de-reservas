# Evaluación de cumplimiento — Examen Final Libre (ISPC)

> Actualizado el 2026-12-04. Se contrastó la consigna con el código local, las pruebas ejecutadas y la información visible del repositorio de GitHub.
>
> **Alcance solicitado:** no se evalúan aquí la rama `main` ni el merge final hacia `main`.

## 1. Resumen ejecutivo

**Resultado general: cumple parcialmente.** El sistema y sus pruebas principales funcionan en el estado local actual, y el repositorio público tiene Issues, Milestones y documentación de diagramas en la Wiki. Todavía hay pendientes de entrega: el tablero Kanban no aparece en GitHub Projects, los cambios locales recientes no están commiteados ni publicados en `develop`, el README tiene formato Markdown defectuoso y falta verificar la ejecución manual completa para la defensa.

| Área | Estado | Evidencia / pendiente |
|---|---|---|
| Requisitos funcionales y roles | **Cumple en el workspace** | Registro, login, administración de usuarios y reservas. El panel de reservas local muestra clientes y envía el ID del usuario seleccionado. |
| Backend Django REST Framework | **Cumple en código y pruebas** | Modelos, API, ORM, validaciones, permisos, manejo de errores y migraciones; 14 pruebas del backend pasan. |
| Frontend Angular | **Cumple en código y pruebas** | SPA, rutas, servicios, formularios, validación y estilos responsive; 23 pruebas pasan y el build finaliza correctamente. Falta prueba visual/manual integral. |
| Base de datos | **Cumple parcialmente** | MySQL está configurado y las migraciones crean las tablas. `database/schema.sql` solo crea la base de datos. |
| Git y GitHub, excluyendo `main` | **Cumple parcialmente** | `develop` existe y tiene historial; los cambios actuales del workspace siguen sin commit. |
| Issues y Milestones | **Cumple** | Hay 15 Issues cerrados y 3 Milestones completos en el repositorio. |
| Tablero Kanban | **No cumple / falta evidencia** | GitHub Projects del repositorio muestra cero proyectos. |
| Diagramas en Wiki | **Cumple documentalmente** | La Wiki incluye la página de datos, modelo relacional y tres imágenes adjuntas, incluida una identificada como diagrama de clases. Revisar legibilidad antes de entregar. |
| README | **Parcial** | Incluye los apartados solicitados, pero tiene bloques de código sin cerrar y formato Markdown que mezcla encabezados con el bloque anterior. |
| Defensa oral y autoría | **No verificable solo con el repositorio** | Las pruebas no demuestran dominio oral ni autoría. Es necesario explicar y ejecutar el sistema personalmente. |

## 2. Evaluación detallada

### A. Requerimientos funcionales y CRUD

- **Sistema de reservas para una sala de coworking:** **Cumple.** El panel identifica la sala única.
- **Administrador y cliente con permisos diferentes:** **Cumple en el código.** Hay rutas protegidas y permisos en la API.
- **Registro e inicio de sesión:** **Cumple.** El registro público crea clientes; el login entrega token.
- **Administrador puede administrar usuarios:** **Cumple.** El panel permite listar, cambiar roles y eliminar usuarios, con manejo de usuarios que tienen reservas.
- **Administrador puede administrar reservas (alta, baja, modificación y consulta):** **Cumple en el workspace local.** La lista permite crear, editar, cancelar y eliminar reservas.
- **Asignación al cliente seleccionado:** **Cumple en el workspace local.** El formulario actualizado carga usuarios desde la API, filtra el rol `cliente` y manda `usuario` con el ID, no el nombre escrito. El serializer limita la relación por ID a usuarios con rol cliente.
- **Cliente puede consultar sus reservas:** **Cumple.** La consulta del backend filtra por el usuario autenticado; el panel del cliente solicita sus reservas.
- **Persistencia:** **Implementada con ORM y MySQL.** Se ejecutaron las pruebas del backend, pero aún conviene hacer una prueba manual de extremo a extremo con la aplicación iniciada.

**Aclaración sobre el diagnóstico anterior:** el código actual de `ReservaViewSet.perform_create()` sí contempla `cliente_nombre`; el riesgo estaba en que el formulario enviaba un nombre y el serializer podía resolver otro usuario por coincidencia o crear un usuario nuevo si no encontraba coincidencia. El formulario local actualizado envía el ID de una cuenta existente. El serializer conserva todavía la ruta anterior para solicitudes que envíen `cliente_nombre`; si se quiere impedir por completo la creación automática de usuarios desde esa ruta, habría que retirarla o rechazarla tras comprobar que ningún cliente de la API dependa de ella.

Archivos principales: [reservas.ts](../../frontend/src/app/components/reservas/reservas.ts), [reservas.html](../../frontend/src/app/components/reservas/reservas.html), [serializers.py](../../backend/api/serializers.py), [views.py](../../backend/api/views.py), [models.py](../../backend/api/models.py).

### B. Backend — Django REST Framework y ORM

- **Models, Serializers, Views y Routers:** **Cumple.** Están implementados en `backend/api/` con `DefaultRouter`.
- **Validaciones:** **Cumple.** Incluye contraseñas, horas, fechas y conflictos de horario.
- **Permisos y manejo de errores:** **Cumple en código.** Se separan permisos de administrador, usuario autenticado y propietario de reserva; se manejan errores de base de datos y usuarios con reservas asociadas.
- **Relaciones:** **Cumple.** `Reserva.usuario` es una clave foránea a `Usuario`; `TokenUsuario.usuario` es una relación uno a uno.
- **Migraciones:** **Cumple.** Están las migraciones `0001` a `0004`.
- **Verificación ejecutada:** `python manage.py test api` terminó con **14 pruebas aprobadas** y sin errores del sistema.

### C. Frontend — Angular SPA

- **Componentes, servicios, routing, formularios reactivos y consumo REST:** **Cumple.**
- **Validación y estados de reserva:** **Cumple en código y pruebas.**
- **Diseño responsive:** **Implementado con clases responsive de Bootstrap.** La compilación no valida por sí sola el aspecto visual; hacer una comprobación manual en escritorio y móvil antes del examen.
- **Pruebas ejecutadas:** `npm test -- --watch=false`: **9 archivos y 23 pruebas aprobadas**.
- **Build ejecutado:** `npm run build`: **finalizó correctamente**.

### D. Base de datos y diagramas

- **MySQL:** **Cumple en configuración.** `backend/backend/settings.py` usa el motor MySQL.
- **Script de creación:** **Parcial / aclarar alcance.** [schema.sql](../../database/schema.sql) crea la base `reserva`; las tablas se crean con `python manage.py migrate`, según el README. Para evitar dudas ante el tribunal, explicar que el SQL crea la base y que Django crea las tablas mediante migraciones; si la consigna exige tablas dentro del SQL, habrá que ampliarlo.
- **DER:** **Cumple documentalmente.** Existe [DER_reserva.png](../../img/DER_reserva.png) en el repositorio y la Wiki describe el modelo de datos.
- **Modelo relacional:** **Cumple documentalmente.** Está descrito en la página de datos de la Wiki, con claves primarias y foráneas.
- **Diagrama de clases simplificado:** **Cumple documentalmente.** La Wiki incluye una imagen identificada como diagrama de clases.
- **Wiki:** [Modelo de Datos y Base de Datos](https://github.com/emilce2411/Sistema-de-gesti-n-de-reservas/wiki/Modelo-de-Datos-y-Base-de-Datos). Revisar que las imágenes se lean y correspondan a las versiones finales del código.

### E. Git y GitHub — excepto rama `main`

- **Repositorio público:** **Cumple.** [Repositorio en GitHub](https://github.com/emilce2411/Sistema-de-gesti-n-de-reservas) visible públicamente.
- **Rama `develop`:** **Existe** y es la rama actual del workspace.
- **Commits descriptivos e historial:** **Cumple parcialmente.** El historial remoto contiene varios commits descriptivos. Sin embargo, las modificaciones locales actuales todavía no están registradas en commits ni publicadas en `develop`.
- **Archivos modificados localmente:** hay cambios en `README.md`, `backend/api/serializers.py`, `backend/api/tests.py` y los archivos `reservas.ts`, `reservas.html` y `reservas.spec.ts`, además de archivos `.pyc` modificados. Los cambios de reservas son los que implementan la selección de cliente por ID.
- **Archivos Python compilados:** **Pendiente de limpieza.** `__pycache__` y `.pyc` están versionados; las pruebas vuelven a modificarlos. No incluir esos binarios en los próximos commits.
- **Plantilla de entorno:** `backend/.env.example` está ignorada por `.gitignore`; no aparece como archivo versionado aunque el README indica que debe usarse. Decidir si se publica la plantilla (sin secretos) o corregir la instrucción del README.
- **Notas:** `.gitignore` también excluye `notas/`; este informe existe localmente, pero no se incluirá en un commit normal mientras esa regla siga activa.
- **Rama `main` y merge final:** **No evaluados**, según el alcance solicitado.

### F. Simulación de trabajo en equipo en GitHub

- **Issues:** **Cumple.** Se encontraron 15 Issues y todos aparecen cerrados.
- **Milestones:** **Cumple.** Hay tres Milestones (Sprint 1, Sprint 2 y Sprint 3), todos completados.
- **Tablero Kanban con Issues:** **No cumple / falta evidencia.** La página Projects del repositorio muestra cero proyectos: [GitHub Projects](https://github.com/emilce2411/Sistema-de-gesti-n-de-reservas/projects). Crear un tablero, agregar los Issues y mostrar estados de trabajo para satisfacer este requisito.
- **Pull Requests:** no se encontraron Pull Requests. La consigna no exige expresamente un PR, pero el flujo profesional debe poder explicarse; el tablero sí es obligatorio.

### G. Documentación — README

El README incluye descripción del proyecto, tecnologías, instrucciones de instalación y estructura del proyecto. También indica crear un entorno virtual, instalar `requirements.txt` y ejecutar migraciones.

**Pendiente:** arreglar los bloques de código Markdown. El bloque que empieza con ` ```bash ` no se cierra antes de “Ejecución del proyecto”; además, varios rótulos como “Bash” y “Plaintext” aparecen como texto y no como bloques correctamente delimitados. Revisar la vista previa completa del README luego de corregirlo.

`requirements.txt` lista versiones fijadas, incluido `python-dotenv==1.1.0`; la afirmación anterior de que no tenía versión fijada o estaba en UTF-16 no corresponde al archivo revisado en esta actualización.

### H. Condiciones de entrega y defensa

- **Aplicación local:** build y pruebas automatizadas pasan. Falta demostrar manualmente registro/login, gestión de reservas por administrador, consulta de la reserva por el cliente correspondiente y persistencia real.
- **Repositorio público:** **Cumple.**
- **Conocimiento completo del código:** **No se puede confirmar mediante inspección del repositorio.** Preparar una explicación de autenticación, permisos, ORM, migraciones, validación de horarios, relación `Reserva.usuario` y consumo de API Angular.
- **Regla de uso de IA:** los commits visibles consultados están atribuidos a la cuenta del estudiante y no hay Pull Requests visibles; no se puede confirmar desde esta revisión la lista de colaboradores ni la autoría material de cada línea. Asegurarse de poder explicar todo el código y cumplir la regla del examen.

## 3. Pendientes priorizados (sin incluir `main`)

### Prioridad 1 — Entrega GitHub

1. Revisar los cambios locales del selector de cliente y sus pruebas.
2. Corregir formato e indentación antes de registrar los cambios.
3. Crear commits descriptivos en `develop` y publicarlos; no agregar archivos `__pycache__` ni `.pyc`.
4. Crear el tablero Kanban en GitHub Projects, incorporar Issues y reflejar sus estados.
5. Resolver la publicación de `backend/.env.example` (sin incluir secretos) y aclarar el uso de `notas/` ignorada.

### Prioridad 2 — Documentación y base de datos

6. Corregir los cierres de bloques de código del README y comprobar la vista previa.
7. Aclarar en README/defensa que `schema.sql` crea la base y las migraciones Django crean las tablas; ampliar el SQL si se requiere que el script genere también las tablas.
8. Revisar visualmente los diagramas y confirmar que DER, modelo relacional y clases sean legibles y actuales en la Wiki.

### Prioridad 3 — Validación antes de la defensa

9. Con MySQL activo, ejecutar `python manage.py check`, `python manage.py migrate` y `python manage.py test`.
10. Probar en navegador: registro → login cliente → consulta y reserva; login administrador → crear, editar, cancelar y eliminar reserva; verificar que la reserva aparezca en la cuenta del cliente elegido.
11. Practicar la demo de cinco minutos y preparar una explicación de las capas del sistema y de cambios simples que pueda pedir el tribunal.

## 4. Conclusión

El proyecto **cumple la mayor parte de los requisitos técnicos en el estado local probado**, incluido el flujo actualizado de asignación de reservas a clientes. **Todavía no debe considerarse completamente listo para entrega** hasta publicar los cambios pendientes en `develop`, crear el tablero Kanban, corregir el README y realizar la demostración manual con persistencia real.
