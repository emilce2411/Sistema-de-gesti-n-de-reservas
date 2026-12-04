import re
from django.utils.crypto import get_random_string
from rest_framework import serializers
from .models import Usuario, Reserva
from django.contrib.auth.hashers import make_password

class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuario
        fields = ['id', 'nombre', 'email', 'telefono', 'password', 'rol']
        extra_kwargs = {'password': {'write_only': True}}

    def validate_password(self, value):
        if len(value or '') < 8:
            raise serializers.ValidationError('La contraseña debe tener al menos 8 caracteres.')
        return value

    def create(self, validated_data):
        request = self.context.get('request')
        usuario_solicitante = getattr(request, 'user', None)
        es_admin = getattr(usuario_solicitante, 'rol', None) == 'admin'

        if not es_admin:
            validated_data['rol'] = 'cliente'

        validated_data['password'] = make_password(validated_data['password'])
        return super().create(validated_data)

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


class ReservaSerializer(serializers.ModelSerializer):
    usuario = serializers.PrimaryKeyRelatedField(
        queryset=Usuario.objects.all(),
        required=False,
        allow_null=True
    )
    cliente_nombre = serializers.CharField(write_only=True, required=False, allow_blank=False)
    usuario_nombre = serializers.CharField(source='usuario.nombre', read_only=True)

    class Meta:
        model = Reserva
        fields = [
            'id',
            'fecha',
            'hora_inicio',
            'hora_fin',
            'estado',
            'usuario',
            'cliente_nombre',
            'usuario_nombre',
        ]

    def _resolver_usuario(self, cliente_nombre, usuario_actual=None):
        nombre_limpio = (cliente_nombre or '').strip()
        if nombre_limpio:
            existente = Usuario.objects.filter(nombre__iexact=nombre_limpio).first()
            if existente:
                return existente
            slug = re.sub(r'[^a-z0-9]+', '.', nombre_limpio.lower()).strip('.') or 'cliente'
            email_base = f"{slug}@smartbooking.local"
            email_candidato = email_base
            contador = 1
            while Usuario.objects.filter(email=email_candidato).exists():
                email_candidato = f"{slug}.{contador}@smartbooking.local"
                contador += 1
            return Usuario.objects.create(
                nombre=nombre_limpio,
                email=email_candidato,
                 password=make_password(get_random_string(12)),
                rol='cliente'
            )
        if usuario_actual:
            return usuario_actual
        raise serializers.ValidationError({'cliente_nombre': 'El nombre del cliente es obligatorio.'})

    def validate(self, attrs):
        fecha = attrs.get('fecha', getattr(self.instance, 'fecha', None))
        hora_inicio = attrs.get('hora_inicio', getattr(self.instance, 'hora_inicio', None))
        hora_fin = attrs.get('hora_fin', getattr(self.instance, 'hora_fin', None))
        estado = attrs.get('estado', getattr(self.instance, 'estado', 'Confirmada'))

        if hora_inicio and hora_fin and hora_fin <= hora_inicio:
         raise serializers.ValidationError({
        'hora_fin': 'La hora de egreso debe ser posterior a la hora de ingreso.'
    })

        if fecha and hora_inicio and hora_fin and estado != 'Cancelada':
            qs = Reserva.objects.filter(
                fecha=fecha,
                hora_inicio__lt=hora_fin,
                hora_fin__gt=hora_inicio,
            ).exclude(estado='Cancelada')
            if self.instance:
                qs = qs.exclude(pk=self.instance.pk)
            if qs.exists():
                raise serializers.ValidationError('Esta fecha y este horario ya están reservados.')

        return attrs

    def create(self, validated_data):
        cliente_nombre = validated_data.pop('cliente_nombre', None)
        usuario = validated_data.get('usuario') or self._resolver_usuario(cliente_nombre)
        validated_data['usuario'] = usuario
        return super().create(validated_data)

    def update(self, instance, validated_data):
        cliente_nombre = validated_data.pop('cliente_nombre', None)
        if cliente_nombre:
            validated_data['usuario'] = self._resolver_usuario(cliente_nombre, instance.usuario)
        elif 'usuario' in validated_data and validated_data['usuario'] is None:
            validated_data['usuario'] = instance.usuario
        return super().update(instance, validated_data)