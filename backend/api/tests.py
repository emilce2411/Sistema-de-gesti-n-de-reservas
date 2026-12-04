from datetime import date, time, timedelta
from django.contrib.auth.hashers import check_password, make_password
from rest_framework import status
from rest_framework.test import APIClient, APITestCase
from .models import Reserva, TokenUsuario, Usuario


class SmartBookingSeguridadYReservasTests(APITestCase):
    def setUp(self):
        self.client = APIClient()

        self.admin = Usuario.objects.create(
            nombre="Admin Coworking",
            email="admin@smartbooking.local",
            telefono="3511000001",
            password=make_password("AdminPass123!"),
            rol="admin",
        )
        self.token_admin = TokenUsuario.objects.create(usuario=self.admin)

        self.cliente = Usuario.objects.create(
            nombre="Emilce Cliente",
            email="emilce@smartbooking.local",
            telefono="3511000002",
            password=make_password("ClientePass123!"),
            rol="cliente",
        )
        self.token_cliente = TokenUsuario.objects.create(usuario=self.cliente)

        self.otro_cliente = Usuario.objects.create(
            nombre="Otro Cliente",
            email="otro@smartbooking.local",
            telefono="3511000003",
            password=make_password("OtroPass123!"),
            rol="cliente",
        )
        self.token_otro = TokenUsuario.objects.create(usuario=self.otro_cliente)

        self.fecha_base = date.today() + timedelta(days=2)

        self.reserva_cliente = Reserva.objects.create(
            usuario=self.cliente,
            fecha=self.fecha_base,
            hora_inicio=time(9, 0),
            hora_fin=time(11, 0),
            estado="Confirmada",
        )

        self.reserva_ajena = Reserva.objects.create(
            usuario=self.otro_cliente,
            fecha=self.fecha_base,
            hora_inicio=time(14, 0),
            hora_fin=time(16, 0),
            estado="Confirmada",
        )

    def _autenticar_como(self, token_obj):
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token_obj.key}")

    def test_endpoints_protegidos_requieren_token(self):
        self.client.credentials()
        resp_usuarios = self.client.get("/api/usuarios/")
        resp_reservas = self.client.get("/api/reservas/")
        self.assertIn(resp_usuarios.status_code, [status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN])
        self.assertIn(resp_reservas.status_code, [status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN])

    def test_login_devuelve_token_y_hashea_password(self):
        self.assertTrue(check_password("ClientePass123!", self.cliente.password))
        self.client.credentials()
        resp = self.client.post(
            "/api/usuarios/login/",
            {"email": "emilce@smartbooking.local", "password": "ClientePass123!"},
            format="json",
        )
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertIn("token", resp.data)
        self.assertEqual(resp.data["usuario"]["email"], "emilce@smartbooking.local")
        self.assertNotIn("password", resp.data["usuario"])

    def test_login_con_credenciales_incorrectas_falla(self):
        self.client.credentials()
        resp = self.client.post(
            "/api/usuarios/login/",
            {"email": "emilce@smartbooking.local", "password": "ClaveEquivocada999!"},
            format="json",
        )
        self.assertIn(resp.status_code, [status.HTTP_400_BAD_REQUEST, status.HTTP_401_UNAUTHORIZED])
        self.assertFalse(isinstance(resp.data, dict) and "token" in resp.data)

    def test_registro_publico_siempre_asigna_rol_cliente(self):
        self.client.credentials()
        resp = self.client.post(
            "/api/usuarios/",
            {
                "nombre": "Nuevo Registro",
                "email": "nuevo@smartbooking.local",
                "telefono": "3511000099",
                "password": "NuevoPass123!",
                "rol": "admin",
            },
            format="json",
        )
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        creado = Usuario.objects.get(email="nuevo@smartbooking.local")
        self.assertEqual(creado.rol, "cliente")
        self.assertNotIn("password", resp.data)

    def test_cliente_no_puede_listar_usuarios_ni_borrar_terceros(self):
        self._autenticar_como(self.token_cliente)

        resp_list = self.client.get("/api/usuarios/")
        self.assertEqual(resp_list.status_code, status.HTTP_403_FORBIDDEN)

        resp_delete = self.client.delete(f"/api/usuarios/{self.otro_cliente.id}/")
        self.assertEqual(resp_delete.status_code, status.HTTP_403_FORBIDDEN)
        self.assertTrue(Usuario.objects.filter(pk=self.otro_cliente.pk).exists())

    def test_cliente_no_puede_elevar_su_rol_a_admin(self):
        self._autenticar_como(self.token_cliente)
        resp = self.client.patch(
            f"/api/usuarios/{self.cliente.id}/",
            {"rol": "admin"},
            format="json",
        )
        self.cliente.refresh_from_db()
        self.assertEqual(self.cliente.rol, "cliente")
        self.assertIn(resp.status_code, [status.HTTP_200_OK, status.HTTP_403_FORBIDDEN])

    def test_admin_puede_listar_y_cambiar_rol_de_usuario(self):
        self._autenticar_como(self.token_admin)

        resp_list = self.client.get("/api/usuarios/")
        self.assertEqual(resp_list.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(resp_list.data), 3)

        resp_patch = self.client.patch(
            f"/api/usuarios/{self.otro_cliente.id}/",
            {"rol": "admin"},
            format="json",
        )
        self.assertEqual(resp_patch.status_code, status.HTTP_200_OK)
        self.otro_cliente.refresh_from_db()
        self.assertEqual(self.otro_cliente.rol, "admin")

    def test_admin_no_puede_eliminar_usuario_con_reservas(self):
        self._autenticar_como(self.token_admin)

        resp = self.client.delete(f"/api/usuarios/{self.cliente.id}/")

        self.assertEqual(resp.status_code, status.HTTP_409_CONFLICT)
        self.assertIn("reservas asociadas", resp.data["detail"])
        self.assertTrue(Usuario.objects.filter(pk=self.cliente.pk).exists())
        self.assertTrue(Reserva.objects.filter(pk=self.reserva_cliente.pk).exists())

    def test_cliente_solo_ve_sus_reservas_y_no_puede_modificar_ajenas(self):
        self._autenticar_como(self.token_cliente)

        resp_lista = self.client.get("/api/reservas/?usuario_id=" + str(self.otro_cliente.id))
        self.assertEqual(resp_lista.status_code, status.HTTP_200_OK)
        ids_devueltos = [r["id"] for r in resp_lista.data]
        self.assertIn(self.reserva_cliente.id, ids_devueltos)
        self.assertNotIn(self.reserva_ajena.id, ids_devueltos)

        resp_ver_ajena = self.client.get(f"/api/reservas/{self.reserva_ajena.id}/")
        self.assertIn(resp_ver_ajena.status_code, [status.HTTP_403_FORBIDDEN, status.HTTP_404_NOT_FOUND])

        resp_editar_ajena = self.client.patch(
            f"/api/reservas/{self.reserva_ajena.id}/",
            {"estado": "Cancelada"},
            format="json",
        )
        self.assertIn(resp_editar_ajena.status_code, [status.HTTP_403_FORBIDDEN, status.HTTP_404_NOT_FOUND])
        self.reserva_ajena.refresh_from_db()
        self.assertEqual(self.reserva_ajena.estado, "Confirmada")

    def test_cliente_crea_reserva_asignada_a_si_mismo(self):
        self._autenticar_como(self.token_cliente)
        resp = self.client.post(
            "/api/reservas/",
            {
                "fecha": self.fecha_base.isoformat(),
                "hora_inicio": "17:00:00",
                "hora_fin": "18:00:00",
                "estado": "Confirmada",
                "usuario": self.otro_cliente.id,
            },
            format="json",
        )
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        reserva_creada = Reserva.objects.get(pk=resp.data["id"])
        self.assertEqual(reserva_creada.usuario, self.cliente)

    def test_disponibilidad_detecta_solapamiento_y_valida_horario(self):
        self._autenticar_como(self.token_cliente)

        resp_ocupado = self.client.get(
            "/api/reservas/disponibilidad/",
            {
                "fecha": self.fecha_base.isoformat(),
                "hora_inicio": "09:30:00",
                "hora_fin": "10:30:00",
            },
        )
        self.assertEqual(resp_ocupado.status_code, status.HTTP_200_OK)
        self.assertFalse(resp_ocupado.data["disponible"])

        resp_libre = self.client.get(
            "/api/reservas/disponibilidad/",
            {
                "fecha": self.fecha_base.isoformat(),
                "hora_inicio": "11:00:00",
                "hora_fin": "12:30:00",
            },
        )
        self.assertEqual(resp_libre.status_code, status.HTTP_200_OK)
        self.assertTrue(resp_libre.data["disponible"])

        resp_invalido = self.client.get(
            "/api/reservas/disponibilidad/",
            {
                "fecha": self.fecha_base.isoformat(),
                "hora_inicio": "15:00:00",
                "hora_fin": "14:00:00",
            },
        )
        self.assertEqual(resp_invalido.status_code, status.HTTP_400_BAD_REQUEST)

    def test_registro_rechaza_password_corta(self):
        self.client.credentials()
        resp = self.client.post(
            "/api/usuarios/",
            {
                "nombre": "Usuario Corto",
                "email": "corto@smartbooking.local",
                "telefono": "3511000088",
                "password": "1234",
                "rol": "cliente",
            },
            format="json",
        )
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(Usuario.objects.filter(email="corto@smartbooking.local").exists())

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

    def test_admin_no_puede_asignar_reserva_a_usuario_admin(self):
        self._autenticar_como(self.token_admin)
        resp = self.client.post(
            "/api/reservas/",
            {
                "usuario": self.admin.id,
                "fecha": self.fecha_base.isoformat(),
                "hora_inicio": "18:30:00",
                "hora_fin": "19:30:00",
                "estado": "Confirmada",
            },
            format="json",
        )

        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST)