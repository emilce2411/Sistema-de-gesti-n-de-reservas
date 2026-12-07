import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService, Reserva, ReservaPayload, Usuario } from '../../services/api';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reservas.html',
  styleUrl: './reservas.css'
})
export class ReservasComponent implements OnInit {
  reservas: Reserva[] = [];
  reservasFiltradas: Reserva[] = [];
  clientes: Usuario[] = [];
  reservaForm: FormGroup;
  filtroForm: FormGroup;
  editandoId: number | null = null;
  mensajeExito = '';
  mensajeError = '';
  alertaHorarioOcupado = '';
  enviando = false;

  readonly meses = [
    { valor: 1, nombre: 'Enero' },
    { valor: 2, nombre: 'Febrero' },
    { valor: 3, nombre: 'Marzo' },
    { valor: 4, nombre: 'Abril' },
    { valor: 5, nombre: 'Mayo' },
    { valor: 6, nombre: 'Junio' },
    { valor: 7, nombre: 'Julio' },
    { valor: 8, nombre: 'Agosto' },
    { valor: 9, nombre: 'Septiembre' },
    { valor: 10, nombre: 'Octubre' },
    { valor: 11, nombre: 'Noviembre' },
    { valor: 12, nombre: 'Diciembre' }
  ];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {
    this.reservaForm = this.fb.group({
  usuario: ['', [Validators.required]],
  fecha: ['', [Validators.required]],
  hora_inicio: ['', [Validators.required]],
  hora_fin: ['', [Validators.required]],
  estado: ['Confirmada']
});

    this.filtroForm = this.fb.group({
      hora: [''],
      dia: [''],
      mes: [''],
      anio: ['']
    });

    this.reservaForm.get('fecha')?.valueChanges.subscribe(() => this.alertaHorarioOcupado = '');
    this.reservaForm.get('hora_inicio')?.valueChanges.subscribe(() => this.alertaHorarioOcupado = '');
    this.reservaForm.get('hora_fin')?.valueChanges.subscribe(() => this.alertaHorarioOcupado = '');

    this.filtroForm.valueChanges.subscribe(() => this.aplicarFiltros());
  }

  ngOnInit(): void {
    this.cargarReservas();
    this.cargarClientes();
  }

  cargarReservas(): void {
    this.apiService.getReservas().subscribe({
      next: (data) => {
        this.reservas = data;
        this.aplicarFiltros();
        this.cdr.markForCheck();
      },
      error: () => {
        this.mensajeError = 'No se pudieron cargar las reservas.';
        this.cdr.markForCheck();
      }
    });
  }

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

  aplicarFiltros(): void {
    const { hora, dia, mes, anio } = this.filtroForm.value;
    const horaFiltro = hora ? this.normalizarHora(hora) : '';
    const diaNum = dia !== '' && dia !== null ? Number(dia) : null;
    const mesNum = mes !== '' && mes !== null ? Number(mes) : null;
    const anioNum = anio !== '' && anio !== null && String(anio).trim() !== '' ? Number(anio) : null;

    this.reservasFiltradas = this.reservas.filter((r) => {
      // r.fecha viene en formato YYYY-MM-DD
      const partesFecha = (r.fecha || '').split('-');
      const rAnio = partesFecha[0] ? Number(partesFecha[0]) : null;
      const rMes = partesFecha[1] ? Number(partesFecha[1]) : null;
      const rDia = partesFecha[2] ? Number(partesFecha[2]) : null;

      if (anioNum !== null && rAnio !== anioNum) {
        return false;
      }
      if (mesNum !== null && rMes !== mesNum) {
        return false;
      }
      if (diaNum !== null && rDia !== diaNum) {
        return false;
      }
      if (horaFiltro) {
        const inicio = this.normalizarHora(r.hora_inicio);
        const fin = this.normalizarHora(r.hora_fin);
        if (!(horaFiltro >= inicio && horaFiltro < fin)) {
          return false;
        }
      }
      return true;
    });
  }

  limpiarFiltros(): void {
    this.filtroForm.reset({
      hora: '',
      dia: '',
      mes: '',
      anio: ''
    });
  }

  private haySuperposicionLocal(
    fecha: string,
    horaInicio: string,
    horaFin: string,
    estado: string
  ): boolean {
    if (!fecha || !horaInicio || !horaFin || estado === 'Cancelada') {
      return false;
    }

    return this.reservas.some((r) => {
      if (r.estado === 'Cancelada' || r.fecha !== fecha) return false;
      if (this.editandoId !== null && r.id === this.editandoId) return false;
      const inicioExistente = this.normalizarHora(r.hora_inicio);
      const finExistente = this.normalizarHora(r.hora_fin);
      return horaInicio < finExistente && horaFin > inicioExistente;
    });
  }

  guardarReserva(): void {
    this.mensajeExito = '';
    this.mensajeError = '';
    this.alertaHorarioOcupado = '';

    if (this.reservaForm.invalid) {
      this.reservaForm.markAllAsTouched();
      this.mensajeError = 'Selecciona un cliente y completa la fecha y las horas de ingreso y egreso.';
      return;
    }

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

    if (payload.hora_fin <= payload.hora_inicio) {
      this.mensajeError = 'La hora de egreso debe ser posterior a la hora de ingreso.';
      return;
    }

    if (this.haySuperposicionLocal(payload.fecha, payload.hora_inicio, payload.hora_fin, payload.estado)) {
      this.alertaHorarioOcupado = 'Esta fecha y este horario ya están reservados.';
      return;
    }

    this.enviando = true;

    if (this.editandoId !== null) {
      this.apiService.updateReserva(this.editandoId, payload).subscribe({
        next: () => {
          this.mensajeExito = 'Reserva actualizada correctamente.';
          this.cancelarEdicion();
          this.cargarReservas();
          this.enviando = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          const msg = this.extraerErrorApi(err, 'No se pudo actualizar la reserva.');
          if (msg.includes('ya están reservados')) {
            this.alertaHorarioOcupado = 'Esta fecha y este horario ya están reservados.';
          } else {
            this.mensajeError = msg;
          }
          this.enviando = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.apiService.createReserva(payload).subscribe({
        next: () => {
          this.mensajeExito = 'Reserva registrada con éxito.';
          this.resetFormulario();
          this.cargarReservas();
          this.enviando = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          const msg = this.extraerErrorApi(err, 'No se pudo registrar la reserva.');
          if (msg.includes('ya están reservados')) {
            this.alertaHorarioOcupado = 'Esta fecha y este horario ya están reservados.';
          } else {
            this.mensajeError = msg;
          }
          this.enviando = false;
          this.cdr.markForCheck();
        }
      });
    }
  }

  cancelarReserva(reserva: Reserva): void {
    if (!reserva.id) return;
    this.mensajeExito = '';
    this.mensajeError = '';
    this.alertaHorarioOcupado = '';

    this.apiService.updateReserva(reserva.id, { estado: 'Cancelada' }).subscribe({
      next: () => {
        this.mensajeExito = `Reserva de ${reserva.usuario_nombre || 'cliente'} cancelada.`;
        this.cargarReservas();
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.mensajeError = this.extraerErrorApi(err, 'No se pudo cancelar la reserva.');
        this.cdr.markForCheck();
      }
    });
  }

  editarReserva(reserva: Reserva): void {
    this.mensajeExito = '';
    this.mensajeError = '';
    this.alertaHorarioOcupado = '';
    this.editandoId = reserva.id ?? null;

    this.reservaForm.patchValue({
      usuario: reserva.usuario ?? '',
      fecha: reserva.fecha,
      hora_inicio: reserva.hora_inicio.slice(0, 5),
      hora_fin: reserva.hora_fin.slice(0, 5),
      estado: reserva.estado
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminarReserva(id?: number): void {
    if (!id) return;
    this.mensajeExito = '';
    this.mensajeError = '';
    this.alertaHorarioOcupado = '';

    this.apiService.deleteReserva(id).subscribe({
      next: () => {
        this.mensajeExito = 'Reserva eliminada de la base de datos.';
        if (this.editandoId === id) {
          this.cancelarEdicion();
        }
        this.cargarReservas();
        this.cdr.markForCheck();
      },
      error: () => {
        this.mensajeError = 'No se pudo eliminar la reserva.';
        this.cdr.markForCheck();
      }
    });
  }

  cancelarEdicion(): void {
    this.editandoId = null;
    this.alertaHorarioOcupado = '';
    this.resetFormulario();
  }

  private resetFormulario(): void {
    this.reservaForm.reset({
      usuario: '',
      fecha: '',
      hora_inicio: '',
      hora_fin: '',
      estado: 'Confirmada'
    });
  }

  private normalizarHora(hora: string): string {
    if (!hora) return '';
    return hora.length === 5 ? `${hora}:00` : hora;
  }

  private extraerErrorApi(err: any, fallback: string): string {
    if (err?.status === 0 || err?.error instanceof ProgressEvent) {
      return 'No se pudo conectar con el servidor.';
    }
    if (!err?.error || typeof err.error !== 'object' && typeof err.error !== 'string') {
      return fallback;
    }
    if (typeof err.error === 'string') return err.error;
    if (err.error.error) return String(err.error.error);
    if (err.error.non_field_errors?.length) return err.error.non_field_errors[0];
    const firstKey = Object.keys(err.error)[0];
    if (firstKey) {
      const val = err.error[firstKey];
      return Array.isArray(val) ? val[0] : String(val);
    }
    return fallback;
  }
}