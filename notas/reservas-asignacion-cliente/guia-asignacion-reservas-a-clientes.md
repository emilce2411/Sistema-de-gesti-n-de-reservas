# Guía: asignar reservas a clientes existentes

## Objetivo

Al crear o editar una reserva desde el panel de administración, mostrar los clientes registrados en la base de datos y guardar la reserva vinculada a la cuenta seleccionada. Así, cuando ese cliente inicie sesión, la reserva aparecerá en su lista.

## Diagnóstico del código actual

En el formulario de administración, el campo de cliente es un cuadro de texto:

- [reservas.html](../../frontend/src/app/components/reservas/reservas.html), líneas 13–25: usa `formControlName="cliente_nombre"`.
- [reservas.ts](../../frontend/src/app/components/reservas/reservas.ts), líneas 44–49 y 157–164: arma el envío con `cliente_nombre`.
- [serializers.py](../../backend/api/serializers.py), líneas 67–88 y 114–118: busca un usuario por nombre; si no encuentra coincidencia, crea otro usuario con un correo generado (`@smartbooking.local`).

Por eso escribir el nombre no garantiza que la reserva quede vinculada a la cuenta que la persona usa para entrar. La solución es enviar el **ID de usuario** seleccionado, no su nombre.

**Aclaración sobre la evaluación anterior:** aunque [cumplimiento-requisitos.md](../revision-examen-final/cumplimiento-requisitos.md) atribuye el problema a que `perform_create()` ignora `cliente_nombre`, el código actual de [views.py](../../backend/api/views.py), línea 166, sí lo contempla. El riesgo comprobable en el código actual está en resolver el destinatario por nombre y crear un usuario nuevo si no hay coincidencia exacta; enviar el ID evita esa ambigüedad.

## Antes de empezar

Los números indicados corresponden al estado de los archivos al momento de preparar esta guía. Después de insertar o quitar líneas, el editor puede mostrar números distintos.

No hace falta crear una tabla ni una migración: [models.py](../../backend/api/models.py) ya define `Reserva.usuario` como una relación `ForeignKey` a `Usuario`.

El backend también ya admite el ID: [serializers.py](../../backend/api/serializers.py), líneas 46–50, declara `usuario` como `PrimaryKeyRelatedField`, y su método `create`, líneas 114–118, guarda ese usuario. [views.py](../../backend/api/views.py), líneas 162–171, permite que el administrador cree la reserva cuando se envía un destinatario. Por lo tanto, para el flujo principal no hace falta cambiar esos métodos.

La API `getUsuarios()` ya existe en [api.ts](../../frontend/src/app/services/api.ts), líneas 42–44. El endpoint de listado está protegido para administradores en [views.py](../../backend/api/views.py), líneas 43–45 y 48–50. Se puede reutilizar; no hay que crear una ruta nueva.

## Cambios paso a paso

### 1. Cargar los clientes en el componente de reservas

Archivo: [reservas.ts](../../frontend/src/app/components/reservas/reservas.ts)

**Importación actual (línea 4):**

```ts
import { ApiService, Reserva, ReservaPayload } from '../../services/api';
```

**Cambiar por:**

```ts
import { ApiService, Reserva, ReservaPayload, Usuario } from '../../services/api';
```

Debajo de las propiedades `reservas` y `reservasFiltradas` (líneas 14–15), agregar:

```ts
clientes: Usuario[] = [];
```

En `ngOnInit()` (líneas 66–68), cargar también los clientes:

```ts
ngOnInit(): void {
  this.cargarReservas();
  this.cargarClientes();
}
```

Agregar este método cerca de `cargarReservas()` (líneas 70–82):

```ts
cargarClientes(): void {
  this.apiService.getUsuarios().subscribe({
    next: (usuarios) => {
      this.clientes = usuarios.filter(
        (usuario) => usuario.rol === 'cliente' && usuario.id !== undefined
      );
      this.cdr.markForCheck();
    },
    error: () => {
      this.mensajeError = 'No se pudieron cargar los clientes.';
      this.cdr.markForCheck();
    }
  });
}
```

Esto reutiliza el endpoint existente, excluye administradores y conserva el ID que se necesita para crear la relación.

### 2. Cambiar el control del formulario de nombre a ID

En el constructor, alrededor de la línea 44, reemplazar el control `cliente_nombre`:

**Antes:**

```ts
this.reservaForm = this.fb.group({
  cliente_nombre: ['', [Validators.required, Validators.minLength(2)]],
  fecha: ['', [Validators.required]],
  hora_inicio: ['', [Validators.required]],
  hora_fin: ['', [Validators.required]],
  estado: ['Confirmada']
});
```

**Después:**

```ts
this.reservaForm = this.fb.group({
  usuario: ['', [Validators.required]],
  fecha: ['', [Validators.required]],
  hora_inicio: ['', [Validators.required]],
  hora_fin: ['', [Validators.required]],
  estado: ['Confirmada']
});
```

### 3. Mostrar un desplegable en el panel

Archivo: [reservas.html](../../frontend/src/app/components/reservas/reservas.html), líneas 12–27.

**Antes:** hay un `<input type="text">` vinculado a `cliente_nombre`.

**Después:** reemplazar todo el bloque del nombre por:

```html
<div class="col-12 col-md-6">
  <label for="usuario" class="form-label">Cliente *</label>
  <select id="usuario" formControlName="usuario" class="form-select">
    <option value="">Selecciona un cliente</option>
    <option *ngFor="let cliente of clientes" [ngValue]="cliente.id">
      {{ cliente.nombre }} — {{ cliente.email }}
    </option>
  </select>
  <div
    *ngIf="reservaForm.get('usuario')?.touched && reservaForm.get('usuario')?.invalid"
    class="text-danger small mt-1"
  >
    Selecciona un cliente registrado.
  </div>
  <div *ngIf="clientes.length === 0" class="form-text">
    No hay clientes registrados para seleccionar.
  </div>
</div>
```

`[ngValue]="cliente.id"` mantiene el valor como número para el formulario. Mostrar el correo junto al nombre ayuda a distinguir clientes que tengan nombres iguales; la asignación sigue basándose en el ID.

### 4. Enviar el ID al backend

En `guardarReserva()`, el control actualiza el mensaje de validación (línea 153) y el objeto `payload` (líneas 157–164).

**Antes:**

```ts
this.mensajeError = 'Completa el nombre del cliente, la fecha y las horas de ingreso y egreso.';
```

Y:

```ts
const raw = this.reservaForm.value;
const payload: ReservaPayload = {
  cliente_nombre: raw.cliente_nombre.trim(),
  fecha: raw.fecha,
  hora_inicio: this.normalizarHora(raw.hora_inicio),
  hora_fin: this.normalizarHora(raw.hora_fin),
  estado: raw.estado || 'Confirmada'
};
```

**Después:**

```ts
this.mensajeError = 'Selecciona un cliente y completa la fecha y las horas de ingreso y egreso.';
```

Y:

```ts
const raw = this.reservaForm.value;
const clienteId = Number(raw.usuario);
if (!Number.isInteger(clienteId) || clienteId <= 0) {
  this.mensajeError = 'Selecciona un cliente registrado.';
  return;
}

const payload: ReservaPayload = {
  usuario: clienteId,
  fecha: raw.fecha,
  hora_inicio: this.normalizarHora(raw.hora_inicio),
  hora_fin: this.normalizarHora(raw.hora_fin),
  estado: raw.estado || 'Confirmada'
};
```

El cuerpo de la solicitud será similar a:

```json
{
  "usuario": 12,
  "fecha": "2026-12-10",
  "hora_inicio": "13:00:00",
  "hora_fin": "14:00:00",
  "estado": "Confirmada"
}
```

En este ejemplo, `12` debe ser el `id` real del cliente seleccionado; no se debe enviar el texto de su nombre como destinatario.

### 5. Conservar el cliente al editar y limpiar el formulario

En `editarReserva()` (líneas 246–252), cambiar:

**Antes:**

```ts
cliente_nombre: reserva.usuario_nombre || '',
```

**Después:**

```ts
usuario: reserva.usuario ?? '',
```

El serializer incluye el ID `usuario` en la respuesta, además del nombre `usuario_nombre`, de modo que el desplegable pueda seleccionar la cuenta asociada.

En `resetFormulario()` (líneas 285–293), cambiar:

**Antes:**

```ts
cliente_nombre: '',
```

**Después:**

```ts
usuario: '',
```

Así, al editar se conserva la cuenta correcta y al terminar o cancelar se limpia la selección.

### 6. Confirmar el tipo y el servicio de API

En [api.ts](../../frontend/src/app/services/api.ts), `ReservaPayload` (líneas 15–22) ya tiene `usuario?: number`; `getUsuarios()` (líneas 42–44) ya hace el GET requerido. No hace falta cambiar el servicio ni agregar un endpoint.

Opcionalmente, se puede quitar `cliente_nombre?: string` de `ReservaPayload` (línea 16) si ya no lo usa ningún otro formulario. Antes de quitarlo, buscar todas las referencias; la reserva del cliente en `usuarios.ts` ya envía `usuario: this.usuarioActivo.id`.

### 7. Actualizar las pruebas del componente

Archivo: [reservas.spec.ts](../../frontend/src/app/components/reservas/reservas.spec.ts)

Al iniciar el componente ahora se realizan dos GET: reservas y usuarios. En el `beforeEach`, líneas 46–50, conserva el primer `await fixture.whenStable()` y reemplaza el bloque existente que espera y responde al GET de reservas por este bloque:

```ts
await fixture.whenStable();

const usuariosReq = httpMock.expectOne(
  (r) => r.url.endsWith('/usuarios/') && r.method === 'GET'
);
usuariosReq.flush([
  { id: 2, nombre: 'Ana', email: 'ana@example.com', rol: 'cliente' },
  { id: 3, nombre: 'Luis', email: 'luis@example.com', rol: 'cliente' },
  { id: 9, nombre: 'Admin', email: 'admin@example.com', rol: 'admin' }
]);

const initReq = httpMock.expectOne(
  (r) => r.url.endsWith('/reservas/') && r.method === 'GET'
);
initReq.flush(reservasBase);

await fixture.whenStable();
```

En los formularios de prueba de las líneas 76–82, 91–97 y 131–137, cambiar `cliente_nombre` por `usuario` y usar el ID del cliente. Por ejemplo:

```ts
component.reservaForm.setValue({
  usuario: 3,
  fecha: '2026-12-10',
  hora_inicio: '13:00',
  hora_fin: '14:00',
  estado: 'Confirmada',
});
```

En la prueba de creación (líneas 101–108), actualizar la expectativa del POST:

```ts
expect(postReq.request.body).toEqual({
  usuario: 3,
  fecha: '2026-12-10',
  hora_inicio: '13:00:00',
  hora_fin: '14:00:00',
  estado: 'Confirmada',
});
```

Es importante que esta prueba verifique `usuario: 3` (o el ID elegido), porque eso comprueba que la reserva apunta a la cuenta correcta.

### 8. Probar también el backend con un ID de cliente

Archivo: [tests.py](../../backend/api/tests.py), después de `test_cliente_crea_reserva_asignada_a_si_mismo()` (líneas 176–191).

Agregar una prueba que autentique al administrador y compruebe el ID persistido:

```py
    def test_admin_crea_reserva_asignada_al_cliente_seleccionado(self):
        self._autenticar_como(self.token_admin)
        resp = self.client.post(
            "/api/reservas/",
            {
                "usuario": self.otro_cliente.id,
                "fecha": self.fecha_base.isoformat(),
                "hora_inicio": "17:00:00",
                "hora_fin": "18:00:00",
                "estado": "Confirmada",
            },
            format="json",
        )

        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        reserva_creada = Reserva.objects.get(pk=resp.data["id"])
        self.assertEqual(reserva_creada.usuario, self.otro_cliente)
```

Esta prueba es la verificación principal de que se guarda la relación correcta en la base de datos.

## Endurecimiento opcional del backend

El filtrado del desplegable evita que se elija un administrador desde la interfaz, pero una petición manual podría enviar cualquier ID. Si se quiere exigir en el servidor que las reservas solo se asignen a clientes, en [serializers.py](../../backend/api/serializers.py), línea 47, cambiar:

```py
queryset=Usuario.objects.all(),
```

por:

```py
queryset=Usuario.objects.filter(rol='cliente'),
```

Esto mantiene el campo como una relación por ID y hace que el backend rechace IDs de administradores. Se recomienda agregar una prueba que envíe `self.admin.id` y espere `HTTP_400_BAD_REQUEST`.

No es necesario cambiar `perform_create()` para el flujo normal: si el administrador envía el ID, el serializer ya lo resuelve y el método permite guardarlo. Si se quita el campo `cliente_nombre` del frontend, también se puede decidir retirar del serializer su compatibilidad anterior (campo `cliente_nombre` y `_resolver_usuario`, líneas 51 y 67–88, además de la lógica en `create` y `update`, líneas 114–125). Hacerlo elimina la creación automática de usuarios con correos sintéticos, pero es un cambio de compatibilidad; primero confirmar que no haya otros clientes de la API que sigan enviando `cliente_nombre`.

## Ejecución y comprobación manual

1. Iniciar MySQL y el backend Django como indica el README del proyecto.
2. Iniciar Angular.
3. Iniciar sesión con una cuenta de administrador y abrir `/reservas`.
4. Confirmar que el desplegable muestra usuarios con rol `cliente`, pero no administradores.
5. Elegir un cliente y crear una reserva con un horario libre.
6. Confirmar en la lista de administración que aparece el nombre del cliente seleccionado.
7. Iniciar sesión con esa cuenta de cliente y comprobar que la reserva aparece en sus reservas.
8. Repetir con otro cliente y confirmar que la reserva no aparece en la primera cuenta.
9. Editar una reserva existente y confirmar que el desplegable muestra su cliente actual.
10. Probar el caso sin clientes registrados y confirmar que se informa que no hay clientes para seleccionar.

Ejecutar las pruebas existentes desde las carpetas correspondientes:

```powershell
# Desde backend
python manage.py test api

# Desde frontend
npm test -- --watch=false
```

Si el proyecto usa otro script de pruebas Angular en `frontend/package.json`, usar ese script en lugar del segundo comando.
