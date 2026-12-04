from datetime import date, time
from django.contrib.auth.hashers import check_password
from django.db import DatabaseError
from django.db.models.deletion import ProtectedError
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.exceptions import APIException, ValidationError
from rest_framework.permissions import AllowAny, IsAuthenticated, BasePermission
from rest_framework.response import Response
from .models import Usuario, Reserva, TokenUsuario
from .serializers import UsuarioSerializer, ReservaSerializer


class UsuarioConReservasError(APIException):
    status_code = status.HTTP_409_CONFLICT
    default_detail = 'No se puede eliminar el usuario porque tiene reservas asociadas.'
    default_code = 'usuario_con_reservas'


class EsAdmin(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and getattr(request.user, 'rol', None) == 'admin')


class EsMismoUsuarioOAdmin(BasePermission):
    def has_object_permission(self, request, view, obj):
        if getattr(request.user, 'rol', None) == 'admin':
            return True
        return obj == request.user


class EsDuenoReservaOAdmin(BasePermission):
    def has_object_permission(self, request, view, obj):
        if getattr(request.user, 'rol', None) == 'admin':
            return True
        return getattr(obj, 'usuario', None) == request.user


class UsuarioViewSet(viewsets.ModelViewSet):
    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer

    def get_permissions(self):
        if self.action in ['create', 'login']:
            return [AllowAny()]
        if self.action in ['list', 'destroy']:
            return [IsAuthenticated(), EsAdmin()]
        return [IsAuthenticated(), EsMismoUsuarioOAdmin()]

    @action(detail=False, methods=['post'])
    def login(self, request):
        identificador = (request.data.get('email') or request.data.get('nombre') or '').strip()
        password = request.data.get('password') or ''

        if not identificador or not password:
            return Response(
                {'error': 'Ingresa tu correo/nombre y contraseña.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        usuario = (
            Usuario.objects.filter(email__iexact=identificador).first()
            or Usuario.objects.filter(nombre__iexact=identificador).first()
        )

        if not usuario or not check_password(password, usuario.password):
            return Response(
                {'error': 'Credenciales incorrectas.'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        token_obj, _ = TokenUsuario.objects.get_or_create(usuario=usuario)
        serializer = self.get_serializer(usuario)
        return Response(
            {'token': token_obj.key, 'usuario': serializer.data},
            status=status.HTTP_200_OK
        )
    def get_queryset(self):
        user = self.request.user
        qs = Usuario.objects.all().order_by('id')
        if getattr(user, 'rol', None) == 'admin':
            return qs
        if getattr(user, 'is_authenticated', False):
            return qs.filter(pk=user.pk)
        return Usuario.objects.none()

    def perform_create(self, serializer):
        request_user = self.request.user
        if getattr(request_user, 'rol', None) == 'admin' and serializer.validated_data.get('rol'):
            serializer.save()
        else:
            serializer.save(rol='cliente')

    def perform_update(self, serializer):
        request_user = self.request.user
        if getattr(request_user, 'rol', None) != 'admin':
            serializer.validated_data.pop('rol', None)
        serializer.save()

    def perform_destroy(self, instance):
        try:
            instance.delete()
        except ProtectedError as exc:
            raise UsuarioConReservasError() from exc

class ReservaViewSet(viewsets.ModelViewSet):
    serializer_class = ReservaSerializer

    def get_permissions(self):
        if self.action in ['retrieve', 'update', 'partial_update', 'destroy']:
            return [IsAuthenticated(), EsDuenoReservaOAdmin()]
        return [IsAuthenticated()]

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

    def get_queryset(self):
        user = self.request.user
        qs = Reserva.objects.select_related('usuario').all().order_by('-fecha', 'hora_inicio')
        if self.action in ['retrieve', 'update', 'partial_update', 'destroy']:
            return qs
        if getattr(user, 'rol', None) != 'admin':
            return qs.filter(usuario=user)

        usuario_id = self.request.query_params.get('usuario_id')
        if usuario_id is not None and usuario_id != '':
            if not usuario_id.isdigit():
                raise ValidationError({'usuario_id': 'Debe ser un ID numérico válido.'})
            qs = qs.filter(usuario_id=int(usuario_id))
        return qs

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

    def handle_exception(self, exc):
        if isinstance(exc, DatabaseError):
            return Response(
                {'error': 'Error de base de datos al procesar la reserva.'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        return super().handle_exception(exc)