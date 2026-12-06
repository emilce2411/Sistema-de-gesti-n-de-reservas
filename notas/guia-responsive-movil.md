# Guía de correcciones responsive y adaptativas para móviles — Frontend

> Actualizado el 2026-12-04 tras verificar el estado actual de `frontend/src/`.
> Ya aplicaste correctamente las mejoras principales de `usuarios-admin.html` (`py-3 py-md-4`, `<div class="d-grid d-sm-block">` en lugar de `w-sm-auto`, `gap-2`, `form-select` en móvil) y el enlace a `/reservas` en `app.html`.
> A continuación se detallan **las fallas y ajustes menores restantes** detectados en el código actual.

---

## Resumen de fallas y ajustes restantes

| Archivo | Falla detectada | Líneas actuales | Impacto |
| :--- | :--- | :--- | :--- |
| `frontend/src/app/app.html` | Falta `navbar-expand-md` y usa `flex-column` + `w-100` fijos en todos los enlaces/botones | Líneas 1, 21–70 | En tablet (`>= 768px`) y escritorio la barra sigue colapsada detrás del botón hamburguesa con botones a ancho completo |
| `frontend/src/app/components/usuarios-admin/usuarios-admin.html` | Tarjeta móvil usa `p-3` fijo y hay una `s` suelta al final (`</div>s`) | Líneas 41 y 149 | Menor ancho útil en `320px` y letra `s` visible al pie de la pantalla |
| `frontend/src/app/components/reservas/reservas.html` | Alerta `alertaHorarioOcupado` sin `min-w-0 text-break` ni `flex-shrink-0` en `btn-close` | Líneas 85–97 | Mensajes largos en `320px` pueden comprimir el botón de cierre |
| `frontend/src/app/components/usuarios/usuarios.html` | Alertas internas con `m-3` fijo frente a `p-2 p-sm-3` en tarjetas móviles | Líneas 69–74 | Pequeño desajuste lateral de márgenes en `320px` |

---

## 1. Navbar adaptativo: colapsable en móvil y horizontal en tablet/escritorio (`app.html`)

Archivo: `frontend/src/app/app.html` (líneas 1 y 21–72)

### Problema
Al quitar `navbar-expand-md` de la línea 1 y dejar `flex-column`, `w-100` y `border-top` sin variantes `md`, la barra de navegación aparece siempre colapsada también en escritorio y tablets. *(Si prefieres mantener el menú hamburguesa también en escritorio de forma intencional, puedes omitir este cambio; si quieres que sea adaptativo por tamaño de pantalla, aplica el ejemplo).*

**Antes (`frontend/src/app/app.html`, líneas 1 y 21–72):**
```html
<nav class="navbar navbar-dark bg-dark px-3">
  ...
    <div class="collapse navbar-collapse mt-2" [class.show]="menuAbierto">
      <div class="d-flex flex-column align-items-stretch gap-2 pt-2 border-top border-secondary">
        <ng-container *ngIf="!authService.estaLogueado(); else sesionIniciada">
          <a routerLink="/login" class="btn btn-sm btn-outline-light w-100 text-nowrap" (click)="cerrarMenu()">
            Iniciar sesión
          </a>
          <a routerLink="/registro" class="btn btn-sm btn-primary w-100 text-nowrap" (click)="cerrarMenu()">
            Registrarse
          </a>
        </ng-container>

        <ng-template #sesionIniciada>
          <ng-container *ngIf="authService.esAdmin()">
            <a routerLink="/reservas" class="btn btn-outline-light btn-sm w-100 text-nowrap" (click)="cerrarMenu()">
              Gestionar reservas
            </a>
            <a routerLink="/usuarios" class="btn btn-outline-info btn-sm w-100 text-nowrap" (click)="cerrarMenu()">
              Gestionar usuarios
            </a>
          </ng-container>

          <span class="text-light small text-break">
            {{ authService.getUsuarioActual()?.nombre }}
            ({{ authService.esAdmin() ? 'Administrador' : 'Usuario' }})
          </span>

          <button type="button" class="btn btn-sm btn-outline-warning w-100 text-nowrap" (click)="salir()">
            Cerrar sesión
          </button>
        </ng-template>
      </div>
    </div>
```

**Después (ejemplo adaptativo: hamburguesa en `< 768px` y barra horizontal en `>= 768px`):**
```html
<nav class="navbar navbar-expand-md navbar-dark bg-dark px-3">
  ...
    <div class="collapse navbar-collapse mt-2 mt-md-0" [class.show]="menuAbierto">
      <div class="ms-auto d-flex flex-column flex-md-row align-items-stretch align-items-md-center gap-2 pt-2 pt-md-0">
        <ng-container *ngIf="!authService.estaLogueado(); else sesionIniciada">
          <a routerLink="/login" class="btn btn-sm btn-outline-light text-nowrap" (click)="cerrarMenu()">
            Iniciar sesión
          </a>
          <a routerLink="/registro" class="btn btn-sm btn-primary text-nowrap" (click)="cerrarMenu()">
            Registrarse
          </a>
        </ng-container>

        <ng-template #sesionIniciada>
          <ng-container *ngIf="authService.esAdmin()">
            <a routerLink="/reservas" class="btn btn-outline-light btn-sm text-nowrap" (click)="cerrarMenu()">
              Gestionar reservas
            </a>
            <a routerLink="/usuarios" class="btn btn-outline-info btn-sm text-nowrap" (click)="cerrarMenu()">
              Gestionar usuarios
            </a>
          </ng-container>

          <span class="text-light small me-md-2 text-break">
            {{ authService.getUsuarioActual()?.nombre }}
            ({{ authService.esAdmin() ? 'Administrador' : 'Usuario' }})
          </span>

          <button type="button" class="btn btn-sm btn-outline-warning text-nowrap" (click)="salir()">
            Cerrar sesión
          </button>
        </ng-template>
      </div>
    </div>
```
*(Al usar `align-items-stretch` en móvil y `align-items-md-center` en escritorio sin `w-100`, los botones ocupan todo el ancho automáticamente en el menú móvil desplegado y su ancho natural en escritorio).*

---

## 2. Padding en tarjetas móviles y cierre HTML en `usuarios-admin.html`

Archivo: `frontend/src/app/components/usuarios-admin/usuarios-admin.html` (líneas 41 y 149)

**Antes (líneas 40–41 y 147–149):**
```html
    <div *ngFor="let usuario of usuarios" class="card shadow-sm">
      <div class="card-body p-3">
```
```html
    </table>
  </div>
</div>s
```

**Después:**
```html
    <div *ngFor="let usuario of usuarios" class="card shadow-sm">
      <div class="card-body p-2 p-sm-3">
```
```html
    </table>
  </div>
</div>
```

---

## 3. Ajustes menores en alertas móviles (`reservas.html` y `usuarios.html`)

### `frontend/src/app/components/reservas/reservas.html` (líneas 85–97)
**Antes:**
```html
      <div
        *ngIf="alertaHorarioOcupado"
        role="alert"
        class="alert alert-warning border-warning d-flex justify-content-between align-items-center gap-2 mt-3 mb-0 fw-semibold"
      >
        <span>{{ alertaHorarioOcupado }}</span>
        <button
          type="button"
          class="btn-close"
          aria-label="Cerrar"
          (click)="alertaHorarioOcupado = ''"
        ></button>
      </div>
```

**Después:**
```html
      <div
        *ngIf="alertaHorarioOcupado"
        role="alert"
        class="alert alert-warning border-warning d-flex justify-content-between align-items-center gap-2 mt-3 mb-0 fw-semibold"
      >
        <span class="min-w-0 text-break">{{ alertaHorarioOcupado }}</span>
        <button
          type="button"
          class="btn-close flex-shrink-0"
          aria-label="Cerrar"
          (click)="alertaHorarioOcupado = ''"
        ></button>
      </div>
```

### `frontend/src/app/components/usuarios/usuarios.html` (líneas 69–74)
**Antes:**
```html
          <div *ngIf="mensajeReservaUsuario" class="alert alert-success m-3 mb-0 small">
            {{ mensajeReservaUsuario }}
          </div>
          <div *ngIf="errorReservaUsuario" class="alert alert-danger m-3 mb-0 small">
            {{ errorReservaUsuario }}
          </div>
```

**Después:**
```html
          <div *ngIf="mensajeReservaUsuario" class="alert alert-success m-2 m-sm-3 mb-0 small">
            {{ mensajeReservaUsuario }}
          </div>
          <div *ngIf="errorReservaUsuario" class="alert alert-danger m-2 m-sm-3 mb-0 small">
            {{ errorReservaUsuario }}
          </div>
```
