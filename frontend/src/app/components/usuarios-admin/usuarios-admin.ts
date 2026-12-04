import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Usuario } from '../../services/api';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-usuarios-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios-admin.html'
})
export class UsuariosAdminComponent implements OnInit {
  private readonly apiService = inject(ApiService);
  private readonly authService = inject(AuthService);
  private readonly cdr = inject(ChangeDetectorRef);

  usuarios: Usuario[] = [];
  rolesSeleccionados: Record<number, 'cliente' | 'admin'> = {};
  cargando = false;
  guardandoId: number | null = null;
  mensajeExito = '';
  mensajeError = '';

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.cargando = true;
    this.mensajeError = '';

    this.apiService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.rolesSeleccionados = {};
        for (const u of data) {
          if (u.id !== undefined) {
            this.rolesSeleccionados[u.id] = u.rol === 'admin' ? 'admin' : 'cliente';
          }
        }
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.cargando = false;
        this.mensajeError = err?.error?.error || err?.error?.detail || 'No se pudieron cargar los usuarios.';
        this.cdr.markForCheck();
      }
    });
  }

  cambiarRol(usuario: Usuario): void {
    if (!usuario.id) return;
    const nuevoRol = this.rolesSeleccionados[usuario.id];
    if (!nuevoRol || nuevoRol === usuario.rol) return;

    this.guardandoId = usuario.id;
    this.mensajeExito = '';
    this.mensajeError = '';

    this.apiService.updateUsuario(usuario.id, { rol: nuevoRol }).subscribe({
      next: (actualizado) => {
        usuario.rol = actualizado.rol;
        this.rolesSeleccionados[usuario.id!] = actualizado.rol === 'admin' ? 'admin' : 'cliente';
        this.guardandoId = null;
        this.mensajeExito = `Rol de ${usuario.nombre} actualizado a "${actualizado.rol}".`;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.guardandoId = null;
        this.rolesSeleccionados[usuario.id!] = usuario.rol === 'admin' ? 'admin' : 'cliente';
        this.mensajeError = err?.error?.error || err?.error?.detail || 'No se pudo actualizar el rol.';
        this.cdr.markForCheck();
      }
    });
  }

  eliminarUsuario(usuario: Usuario): void {
    if (!usuario.id) return;
    if (this.esUsuarioActual(usuario)) {
      this.mensajeError = 'No puedes eliminar tu propia cuenta mientras estás en sesión.';
      return;
    }

    const confirmar = window.confirm(`¿Seguro que deseas eliminar a ${usuario.nombre} (${usuario.email})?`);
    if (!confirmar) return;

    this.guardandoId = usuario.id;
    this.mensajeExito = '';
    this.mensajeError = '';

    this.apiService.deleteUsuario(usuario.id).subscribe({
      next: () => {
        this.usuarios = this.usuarios.filter((u) => u.id !== usuario.id);
        this.guardandoId = null;
        this.mensajeExito = `Usuario ${usuario.nombre} eliminado.`;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.guardandoId = null;
        this.mensajeError = err?.error?.error || err?.error?.detail || 'No se pudo eliminar el usuario.';
        this.cdr.markForCheck();
      }
    });
  }

  esUsuarioActual(usuario: Usuario): boolean {
    const actual = this.authService.getUsuarioActual();
    return Boolean(actual?.id && usuario.id && actual.id === usuario.id);
  }
}