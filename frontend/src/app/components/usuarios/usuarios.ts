import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService, Reserva, Usuario } from '../../services/api';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class UsuariosComponent implements OnInit {
  readonly telefonoReservas = '+54 351 555 0190';
  readonly telefonoHref = 'tel:+543515550190';

  usuarioActivo: Usuario | null = null;
  misReservas: Reserva[] = [];
  disponibilidadForm: FormGroup;

  estadoConsulta: 'ninguno' | 'ocupado' | 'disponible' = 'ninguno';
  mensajeConsulta = '';
  reservaPendienteConfirmacion: {
    fecha: string;
    hora_inicio: string;
    hora_fin: string;
  } | null = null;

  mensajeReservaUsuario = '';
  errorReservaUsuario = '';

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.disponibilidadForm = this.fb.group({
      fecha: ['', [Validators.required]],
      hora_inicio: ['', [Validators.required]],
      hora_fin: ['', [Validators.required]]
    });

    this.disponibilidadForm.valueChanges.subscribe(() => {
      this.estadoConsulta = 'ninguno';
      this.mensajeConsulta = '';
      this.reservaPendienteConfirmacion = null;
    });
  }

  ngOnInit(): void {
    this.usuarioActivo = this.authService.getUsuarioActual();
    if (!this.usuarioActivo) {
      this.router.navigate(['/login']);
      return;
    }
    if (this.usuarioActivo.rol === 'admin') {
      this.router.navigate(['/reservas']);
      return;
    }
    this.cargarMisReservas();
  }

  cargarMisReservas(): void {
    if (!this.usuarioActivo?.id) return;
    this.apiService.getReservas(this.usuarioActivo.id).subscribe({
      next: (data) => {
        this.misReservas = data;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorReservaUsuario = 'No se pudieron cargar tus reservas.';
        this.cdr.markForCheck();
      }
    });
  }

  cancelarMiReserva(reserva: Reserva): void {
    if (!reserva.id) return;
    this.mensajeReservaUsuario = '';
    this.errorReservaUsuario = '';

    this.apiService.updateReserva(reserva.id, { estado: 'Cancelada' }).subscribe({
      next: () => {
        this.mensajeReservaUsuario = 'Reserva cancelada correctamente.';
        this.cargarMisReservas();
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorReservaUsuario = 'No se pudo cancelar la reserva.';
        this.cdr.markForCheck();
      }
    });
  }

  consultarDisponibilidad(): void {
    this.estadoConsulta = 'ninguno';
    this.mensajeConsulta = '';
    this.reservaPendienteConfirmacion = null;

    if (this.disponibilidadForm.invalid) {
      this.disponibilidadForm.markAllAsTouched();
      this.estadoConsulta = 'ocupado';
      this.mensajeConsulta = 'Selecciona una fecha, hora de ingreso y hora de egreso.';
      return;
    }

    const { fecha, hora_inicio, hora_fin } = this.disponibilidadForm.value;
    const inicioNorm = this.normalizarHora(hora_inicio);
    const finNorm = this.normalizarHora(hora_fin);

    if (finNorm <= inicioNorm) {
      this.estadoConsulta = 'ocupado';
      this.mensajeConsulta = 'La hora de egreso debe ser posterior a la hora de ingreso.';
      return;
    }

    this.apiService.consultarDisponibilidad(fecha, inicioNorm, finNorm).subscribe({
      next: (res) => {
        if (!res.disponible) {
          this.estadoConsulta = 'ocupado';
          this.mensajeConsulta = 'Este horario no está disponible.';
        } else {
          this.estadoConsulta = 'disponible';
          this.mensajeConsulta = 'Hay disponibilidad. ¿Desea hacer una reserva?';
          this.reservaPendienteConfirmacion = {
            fecha,
            hora_inicio: inicioNorm,
            hora_fin: finNorm
          };
        }
        this.cdr.markForCheck();
      },
      error: () => {
        this.estadoConsulta = 'ocupado';
        this.mensajeConsulta = 'No se pudo consultar la disponibilidad.';
        this.cdr.markForCheck();
      }
    });
  }

    confirmarReservaSi(): void {
    if (!this.reservaPendienteConfirmacion) return;
    if (!this.usuarioActivo?.id) {
      this.errorReservaUsuario = 'Tu sesión es inválida. Vuelve a iniciar sesión.';
      return;
    }

    this.apiService
      .createReserva({
        usuario: this.usuarioActivo.id,
        fecha: this.reservaPendienteConfirmacion.fecha,
        hora_inicio: this.reservaPendienteConfirmacion.hora_inicio,
        hora_fin: this.reservaPendienteConfirmacion.hora_fin,
        estado: 'Confirmada'
      })
      .subscribe({
        next: () => {
          this.mensajeReservaUsuario = 'Reserva agregada a la Lista de Reservas.';
          this.estadoConsulta = 'ninguno';
          this.mensajeConsulta = '';
          this.reservaPendienteConfirmacion = null;
          this.disponibilidadForm.reset();
          this.cargarMisReservas();
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.estadoConsulta = 'ocupado';
          if (err?.status === 0) {
            this.mensajeConsulta = 'No se pudo conectar con el servidor. Intenta nuevamente más tarde.';
          } else{
            this.mensajeConsulta =
            err?.error?.non_field_errors?.[0] ||
            err?.error?.error ||
            'No se pudo crear la reserva. Intenta nuevamente.';
          }
        this.cdr.markForCheck();
        }
      });
  }

  private normalizarHora(hora: string): string {
    if (!hora) return '';
    return hora.length === 5 ? `${hora}:00` : hora;
  }
}