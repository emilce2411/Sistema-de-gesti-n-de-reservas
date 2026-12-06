# Dependencias rotas y problemas de integracion

Fecha de revision: 2026-11-30

## Resumen ejecutivo

Se revisaron los manifiestos, imports, rutas, configuraciones, dependencias instaladas y ejecucion de pruebas.

| Area | Resultado |
|---|---|
| Frontend Angular | Compila correctamente |
| Pruebas frontend | 7 archivos y 8 pruebas aprobados |
| Dependencias npm | Instaladas y sin conflictos segun `npm ls --depth=0` |
| Backend Django | Sin problemas de sistema despues de instalar las dependencias |
| Migraciones Django | No hay cambios pendientes |
| Pruebas backend | 4 pruebas aprobadas |
| Dependencia funcional rota confirmada | Consulta de disponibilidad del frontend sin endpoint en el backend |

## 1. Ruta de disponibilidad inexistente en Django

**Severidad:** critica

El frontend envia una peticion a `/api/reservas/disponibilidad/`, pero el backend no registra ninguna accion con ese nombre.

### Ubicacion del error

- Frontend: `frontend/src/app/services/api.ts`, lineas 67-80
- Frontend: `frontend/src/app/components/usuarios/usuarios.ts`, lineas 99-139
- Backend: `backend/api/views.py`, clase `ReservaViewSet`, comienza en la linea 41
- Backend: `backend/api/urls.py`, registros de rutas en las lineas 7-11

### Evidencia

El metodo frontend construye esta URL:

```ts
return this.http.get<{ disponible: boolean }>(
  `${this.baseUrl}/reservas/disponibilidad/`,
  { params }
);
```

Sin embargo, `ReservaViewSet` solo define `get_queryset` y `handle_exception`. DRF no crea automaticamente una ruta `/disponibilidad/`.

### Codigo que debe agregarse

Agregar el siguiente metodo dentro de `ReservaViewSet` en `backend/api/views.py`, antes de `get_queryset`:

```python
    @action(detail=False, methods=['get'], url_path='disponibilidad')
    def disponibilidad(self, request):
        fecha = request.query_params.get('fecha')
        hora_inicio = request.query_params.get('hora_inicio')
        hora_fin = request.query_params.get('hora_fin')

        if not fecha or not hora_inicio or not hora_fin:
            raise ValidationError({
                'detalle': 'Debes enviar fecha, hora_inicio y hora_fin.'
            })

        try:
            fecha_reserva = date.fromisoformat(fecha)
            hora_inicio_reserva = time.fromisoformat(hora_inicio)
            hora_fin_reserva = time.fromisoformat(hora_fin)
        except ValueError:
            raise ValidationError({
                'detalle': 'Los formatos de fecha u hora no son validos.'
            })

        if hora_fin_reserva <= hora_inicio_reserva:
            raise ValidationError({
                'hora_fin': 'La hora de egreso debe ser posterior a la hora de ingreso.'
            })

        hay_conflicto = Reserva.objects.filter(
            fecha=fecha_reserva,
            hora_inicio__lt=hora_fin_reserva,
            hora_fin__gt=hora_inicio_reserva,
        ).exclude(estado='Cancelada').exists()

        return Response({'disponible': not hay_conflicto}, status=status.HTTP_200_OK)
```

Tambien importa `date` y `time` en `backend/api/views.py`:

```python
from datetime import date, time
```

Nota: `TypeValueError` no existe en Python. El bloque correcto usa solamente `ValueError`:

```python
        except ValueError:
```

## 2. URL de API duplicada y configuracion ignorada

**Severidad:** media

El frontend define `apiUrl` en `frontend/src/environments/environment.ts`, pero `ApiService` no usa esa variable y repite la URL directamente.

### Ubicacion del error

- Configuracion: `frontend/src/environments/environment.ts`, lineas 1-3
- Servicio: `frontend/src/app/services/api.ts`, linea 36
- Todas las URLs: `frontend/src/app/services/api.ts`, lineas 40-91

### Ejemplo incorrecto actual

```ts
private baseUrl = 'http://127.0.0.1:8000/api';
```

### Codigo recomendado

En `frontend/src/app/services/api.ts`:

```ts
import { environment } from '../../environments/environment';
```

Luego reemplazar la propiedad:

```ts
private readonly baseUrl = environment.apiUrl;
```

Con esto cambia una sola configuracion cuando la API se despliega o cambia de host.

## 3. Login envia siempre el identificador como email

**Severidad:** media

El formulario permite ingresar un correo o un nombre, pero el componente siempre crea una credencial con la clave `email`.

### Ubicacion del error

- `frontend/src/app/components/login/login.ts`, lineas 42-44
- Backend: `backend/api/views.py`, lineas 16-21

### Codigo actual

```ts
this.apiService.login({ email: identificador.trim(), password }).subscribe({
```

### Codigo recomendado

```ts
const identificador = this.loginForm.value.identificador.trim();

this.apiService.login({
  email: identificador,
  nombre: identificador,
  password
}).subscribe({
```

El backend ya intenta resolver primero el email y luego el nombre:

```python
usuario = Usuario.objects.filter(email__iexact=identificador).first()
if not usuario:
    usuario = Usuario.objects.filter(nombre__iexact=identificador).first()
```

Aunque el backend puede aceptar el valor bajo la clave `email`, enviar ambas claves hace que el contrato con el frontend sea consistente.

## 4. Credenciales sensibles y configuracion de base de datos en codigo

**Severidad:** alta

La configuracion contiene datos que no deben quedar escritos directamente en el repositorio.

### Ubicacion del error

- `backend/backend/settings.py`, linea 23: clave Django
- `backend/backend/settings.py`, linea 91: contrasena MySQL `1234`
- `backend/backend/settings.py`, linea 89: nombre de base
- `backend/backend/settings.py`, lineas 92-93: host y puerto

### Codigo recomendado

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': os.environ['DB_NAME'],
        'USER': os.environ['DB_USER'],
        'PASSWORD': os.environ['DB_PASSWORD'],
        'HOST': os.environ.get('DB_HOST', 'localhost'),
        'PORT': os.environ.get('DB_PORT', '3306'),
    }
}
```

```python
SECRET_KEY = os.environ['DJANGO_SECRET_KEY']
```

Si no se desea exigir variables en desarrollo local, se puede usar valores locales solo fuera del repositorio mediante `.env` o variables del sistema. La clave y la contrasena actuales deben cambiarse.

## 5. Archivo de requisitos con formato no uniforme

**Severidad:** baja

`requirements.txt` esta almacenado con codificacion UTF-16/BOM. `pip` pudo leerlo en esta maquina, pero no es el formato portable habitual y puede fallar en otros entornos o editores.

### Ubicacion

- `requirements.txt`, 7 lineas

### Cambio recomendado

Guardar el archivo como UTF-8 y verificar su contenido sin caracteres NUL:

```text
asgiref==3.13.0
Django==6.1.3
django-cors-headers==4.9.0
djangorestframework==3.18.3
mysqlclient==2.3.1
sqlparse==0.6.1
tzdata==2026.6
```

Luego verificar:

```powershell
py -3.13 -m pip install -r requirements.txt
```

## 6. Actualizacion de reserva permite datos inconsistentes

**Severidad:** media

El serializer fuerza el rol `cliente` solo al crear usuarios. Eso es una medida adecuada para impedir registros publicos como administrador, pero el mismo serializer permite que un endpoint con permisos adecuados cambie un usuario existente.

### Ubicacion

- `backend/api/serializers.py`, lineas 13-20
- `backend/api/serializers.py`, linea 10: `rol` incluido en los campos

### Cambio recomendado si se mantiene un endpoint publico

Separar los campos de entrada segun operacion o impedir cambios de rol en `update`:

```python
    def update(self, instance, validated_data):
        validated_data.pop('rol', None)
        if 'password' in validated_data:
            validated_data['password'] = make_password(validated_data['password'])
        return super().update(instance, validated_data)
```

Para administracion real, crear un serializer separado para administradores en vez de usar el mismo `UsuarioSerializer`.

## 7. Dependencias ya verificadas y sin conflicto

No se encontraron imports rotos en el frontend ni conflictos en su arbol npm despues de ejecutar `npm ls --depth=0`.

El backend tampoco tiene problemas de imports despues de instalar las dependencias desde `requirements.txt`. Se verifico:

```text
py -3.13 manage.py check
System check identified no issues (0 silenced).

py -3.13 manage.py makemigrations --check --dry-run
No changes detected

py -3.13 manage.py test
Found 4 test(s).
OK
```

## Orden de correccion recomendado

1. Agregar `ReservaViewSet.disponibilidad`.
2. Mover las credenciales de base de datos y Django fuera de `settings.py`.
3. Usar `environment.apiUrl` en `ApiService`.
4. Enviar `email`, `nombre` y `password` desde el login.
5. Bloquear cambios de `rol` en el update del usuario.
6. Guardar `requirements.txt` como UTF-8.

