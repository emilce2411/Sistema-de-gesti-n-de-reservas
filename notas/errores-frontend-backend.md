# Informe de errores y correcciones — Frontend, Backend y Repositorio

> Actualizado el 2026-12-04 tras revisar todos los cambios recientes y verificar que `npm run build` (`486.44 kB`) y `npx ng test --watch=false` (**9/9 archivos, 23/23 tests**) pasan sin errores.
> Ya quedaron corregidos: `ReservaViewSet.perform_create` (soporta `cliente_nombre`), `registro.spec.ts`, enlace a `/reservas` en `app.html`, `w-sm-auto` en `usuarios-admin.html`, `authInterceptor` ante `403`, `requirements.txt` en UTF-8 y `database/schema.sql`.
> A continuación están **los errores activos que quedan por corregir**.

---

## Parte 1: Errores en el Frontend (`frontend/`)

### 1. Carácter `s` suelto al final de `usuarios-admin.html` (Alto — Bug visual en pantalla)
**Archivo y línea:** `frontend/src/app/components/usuarios-admin/usuarios-admin.html` (línea 149)

**Problema:**
El cierre del contenedor principal tiene una `s` extra (`</div>s`), por lo que Angular renderiza literalmente la letra `s` al final de la vista de Gestión de Usuarios.

**Antes (líneas 147–149):**
```html
    </table>
  </div>
</div>s
```

**Después:**
```html
    </table>
  </div>
</div>
```

---

### 2. `cambiarRol()` en `usuarios-admin.ts` no bloquea el auto-cambio de rol en lógica TS (Bajo/Medio — Seguridad defensiva)
**Archivo y líneas:** `frontend/src/app/components/usuarios-admin/usuarios-admin.ts` (líneas 53–57)

**Problema:**
El template (`usuarios-admin.html`, líneas 63, 75, 119, 131) deshabilita los controles cuando `esUsuarioActual(usuario)` es verdadero, pero a diferencia de `eliminarUsuario()` (línea 81), el método `cambiarRol()` no tiene esa validación en TypeScript.

**Antes (`usuarios-admin.ts`, líneas 53–57):**
```ts
  cambiarRol(usuario: Usuario): void {
    if (!usuario.id) return;
    const nuevoRol = this.rolesSeleccionados[usuario.id];
    if (!nuevoRol || nuevoRol === usuario.rol) return;
```

**Después (ejemplo):**
```ts
  cambiarRol(usuario: Usuario): void {
    if (!usuario.id) return;
    if (this.esUsuarioActual(usuario)) {
      this.mensajeError = 'No puedes cambiar tu propio rol mientras estás en sesión.';
      return;
    }
    const nuevoRol = this.rolesSeleccionados[usuario.id];
    if (!nuevoRol || nuevoRol === usuario.rol) return;
```

---

### 3. Regla de rutas públicas demasiado amplia en `authInterceptor` (Bajo — Robustez)
**Archivo y líneas:** `frontend/src/app/services/auth.interceptor.ts` (líneas 12–15)

**Problema:**
`req.url.includes('/usuarios') && req.method === 'POST'` coincide con cualquier subruta futura bajo `/usuarios/...` (por ejemplo si un admin hiciera un `POST` a `/api/usuarios/algo/`), omitiendo el header `Authorization`. Usar expresiones regulares ancladas al final de la URL evita falsos positivos.

**Antes (`auth.interceptor.ts`, líneas 12–15):**
```ts
  const esRutaAuth =
    req.url.includes('/login') ||
    req.url.includes('/registro') ||
    (req.url.includes('/usuarios') && req.method === 'POST');
```

**Después (ejemplo):**
```ts
  const esLogin = /\/usuarios\/login\/?$/.test(req.url);
  const esRegistro = req.method === 'POST' && /\/usuarios\/?$/.test(req.url);
  const esRutaAuth = esLogin || esRegistro;
```

---

## Parte 2: Errores en el Backend (`backend/`)

### 1. Tokens sin invalidación al cambiar contraseña/rol ni endpoint de logout (Medio — Seguridad)
**Archivos y líneas:**
- `backend/api/models.py` (líneas 36–44)
- `backend/api/views.py` (línea 72)
- `backend/api/serializers.py` (líneas 29–42)

**Problema:**
1. `TokenUsuario` es `OneToOneField` y `login` usa `get_or_create`: un usuario mantiene el mismo token aunque cambie su contraseña, le cambien el rol o cierre sesión.
2. En `UsuarioSerializer.update()` (`serializers.py`, líneas 39–40), el `elif 'password' in validated_data:` es código muerto porque `validate_password` (líneas 13–16) ya exige mínimo 8 caracteres antes de llegar a `update()`.

**Antes (`backend/api/serializers.py`, líneas 29–42):**
```python
    def update(self, instance, validated_data):
        request = self.context.get('request')
        req_user = getattr(request, 'user', None)
        es_admin = bool(req_user and getattr(req_user, 'rol', None) == 'admin')

        if not es_admin:
            validated_data.pop('rol', None)

        if 'password' in validated_data and validated_data['password']:
            validated_data['password'] = make_password(validated_data['password'])
        elif 'password' in validated_data:
            validated_data.pop('password')

        return super().update(instance, validated_data)
```

**Después (ejemplo):**
```python
    def update(self, instance, validated_data):
        request = self.context.get('request')
        req_user = getattr(request, 'user', None)
        es_admin = bool(req_user and getattr(req_user, 'rol', None) == 'admin')

        if not es_admin:
            validated_data.pop('rol', None)

        cambio_sensible = 'password' in validated_data or 'rol' in validated_data
        if 'password' in validated_data:
            validated_data['password'] = make_password(validated_data['password'])

        actualizado = super().update(instance, validated_data)
        if cambio_sensible and hasattr(actualizado, 'auth_token'):
            actualizado.auth_token.delete()
        return actualizado
```

---

### 2. `import os` duplicado en `settings.py` y formato de indentación en `views.py`/`serializers.py` (Bajo — Limpieza)
**Archivos y líneas:**
- `backend/backend/settings.py` (líneas 14 y 27)
- `backend/api/views.py` (líneas 162–171)
- `backend/api/serializers.py` (línea 83)

**Problema:**
1. `settings.py` importa `os` en la línea 14 y lo vuelve a importar en la línea 27.
2. `views.py` (líneas 162–171) mezcla indentación de 2 espacios dentro de `perform_create()` mientras el resto del archivo usa 4 espacios.
3. `serializers.py` (línea 83) tiene un espacio extra antes de `password=make_password(...)`.

**Antes (`backend/backend/settings.py`, líneas 26–28):**
```python
# SECURITY WARNING: don't run with debug turned on in production!
import os
```
**Después:** eliminar la línea 27 (`import os`).

**Antes (`backend/api/views.py`, líneas 162–171):**
```python
    def perform_create(self, serializer):
      user = self.request.user
      tiene_destinatario = bool(
        serializer.validated_data.get('usuario')
        or serializer.validated_data.get('cliente_nombre')
    )
      if getattr(user, 'rol', None) == 'admin' and tiene_destinatario:
        serializer.save()
      else:
        serializer.save(usuario=user)
```
**Después:**
```python
    def perform_create(self, serializer):
        user = self.request.user
        tiene_destinatario = bool(
            serializer.validated_data.get('usuario')
            or serializer.validated_data.get('cliente_nombre')
        )
        if getattr(user, 'rol', None) == 'admin' and tiene_destinatario:
            serializer.save()
        else:
            serializer.save(usuario=user)
```

---

### 3. Falta test de backend para creación de reserva con `cliente_nombre` como Admin (Bajo — Cobertura)
**Archivo:** `backend/api/tests.py`

**Problema:**
Las pruebas cubren el flujo del cliente, pero no prueban `POST /api/reservas/` autenticado como Admin enviando `cliente_nombre`, que es exactamente el flujo del panel de administración en Angular. (Y recuerda ejecutar `python manage.py test` con el servicio MySQL local iniciado).

---

## Parte 3: Errores en Documentación y Git (`README.md` y `.gitignore`)

### 1. Bloques Markdown rotos en `README.md` (Alto — Presentación en GitHub)
**Archivo y líneas:** `README.md` (líneas 17–96)

**Problema:**
En la línea 17 se abre ```` ```bash ```` y **no se cierra con ```` ``` ````** después de `python manage.py test` (línea 23). Además, los bloques de las líneas 26, 32, 40, 54 y 64 tienen solo la palabra `Bash` / `Plaintext` sin triples backticks ```` ``` ````. En GitHub, todo desde la línea 18 hasta el final del archivo se renderiza dentro de un único bloque de código roto.

**Antes (`README.md`, líneas 17–44):**
```markdown
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r ..\requirements.txt
python manage.py check
python manage.py migrate
python manage.py test
Ejecución del proyecto
Backend
Bash


cd backend
python manage.py runserver
```

**Después (ejemplo cerrando e iniciando cada bloque correctamente y usando encabezados `##`/`###`):**
````markdown
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r ..\requirements.txt
python manage.py check
python manage.py migrate
python manage.py test
```

## Ejecución del proyecto

### Backend
```bash
cd backend
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm start
```

Para compilar la versión de producción:
```bash
npm run build
```
````
*(Aplicar el mismo cierre ```` ``` ```` antes y después del comando `manage.py shell` en la línea 54–58 y en el árbol de `Estructura del proyecto` en la línea 63–96).*

---

### 2. `.gitignore` oculta `backend/.env.example` y siguen 17 `.pyc` trackeados en Git (Alto — Entrega en GitHub)
**Archivo y líneas:** `.gitignore` (líneas 4–9)

**Problema:**
1. La línea 5 ignora `backend/.env.example`. Al subir a GitHub, quien clone el proyecto no tendrá la plantilla `.env.example` para configurar su `.env` local.
2. Aunque se agregó `__pycache__/` y `*.pyc` en las líneas 8–9, Git aún conserva 17 archivos `.pyc` previamente añadidos al índice (`git ls-files "*__pycache__*"`).

**Antes (`.gitignore`, líneas 1–6):**
```gitignore
# Entornos virtuales y secretos
venv/
.venv/
backend/.env
backend/.env.example
```

**Después:**
```gitignore
# Entornos virtuales y secretos
venv/
.venv/
backend/.env
```
Y ejecutar en terminal (desde la raíz) para sacar los `.pyc` ya cacheados del índice sin borrar los archivos locales:
```bash
git rm -r --cached backend/api/__pycache__ backend/api/migrations/__pycache__ backend/backend/__pycache__
```
