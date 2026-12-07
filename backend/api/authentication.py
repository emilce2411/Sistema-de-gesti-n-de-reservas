from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed
from .models import TokenUsuario


class UsuarioTokenAuthentication(BaseAuthentication):
    keyword = 'Token'

    def authenticate(self, request):
        auth_header = request.headers.get('Authorization', '')
        if not auth_header.startswith(f'{self.keyword} '):
            return None

        key = auth_header.split(' ', 1)[1].strip()
        if not key:
            raise AuthenticationFailed('Token vacío.')

        token_obj = TokenUsuario.objects.select_related('usuario').filter(key=key).first()
        if not token_obj:
            raise AuthenticationFailed('Token inválido.')

        return (token_obj.usuario, token_obj)