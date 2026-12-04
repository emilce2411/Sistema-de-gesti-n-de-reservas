import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { ReservasComponent } from './reservas';

describe('ReservasComponent', () => {
  let component: ReservasComponent;
  let fixture: ComponentFixture<ReservasComponent>;
  let httpMock: HttpTestingController;

  const reservasBase = [
    {
      id: 1,
      usuario: 2,
      usuario_nombre: 'Ana',
      fecha: '2026-12-10',
      hora_inicio: '09:00:00',
      hora_fin: '11:00:00',
      estado: 'Confirmada',
    },
    {
      id: 2,
      usuario: 3,
      usuario_nombre: 'Luis',
      fecha: '2026-12-10',
      hora_inicio: '11:00:00',
      hora_fin: '13:00:00',
      estado: 'Confirmada',
    },
  ];

  beforeEach(async () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [ReservasComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservasComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    await fixture.whenStable();

    const usuariosReq = httpMock.expectOne((r) => r.url.endsWith('/usuarios/') && r.method === 'GET');
    usuariosReq.flush([
      { id: 2, nombre: 'Ana', email: 'ana@example.com', rol: 'cliente' },
      { id: 3, nombre: 'Luis', email: 'luis@example.com', rol: 'cliente' },
      { id: 9, nombre: 'Admin', email: 'admin@example.com', rol: 'admin' },
    ]);

    const initReq = httpMock.expectOne((r) => r.url.endsWith('/reservas/') && r.method === 'GET');
    initReq.flush(reservasBase);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
    vi.restoreAllMocks();
  });

  it('should create y carga las reservas iniciales', () => {
    expect(component).toBeTruthy();
    expect(component.reservas.length).toBe(2);
    expect(component.reservasFiltradas.length).toBe(2);
    expect(component.clientes.length).toBe(2);
  });

  it('no considera activa a las 11:00 una reserva que termina a las 11:00', () => {
    component.filtroForm.patchValue({ hora: '11:00' });

    const idsFiltrados = component.reservasFiltradas.map((r) => r.id);
    expect(idsFiltrados).not.toContain(1);
    expect(idsFiltrados).toContain(2);
  });

  it('muestra alerta cuando el horario se superpone con una reserva existente', () => {
    component.reservaForm.setValue({
      usuario: 3,
      fecha: '2026-12-10',
      hora_inicio: '09:30',
      hora_fin: '10:30',
      estado: 'Confirmada',
    });

    component.guardarReserva();

    expect(component.alertaHorarioOcupado).toBe('Esta fecha y este horario ya están reservados.');
    httpMock.expectNone((r) => r.url.endsWith('/reservas/') && r.method === 'POST');
  });

  it('registra una reserva disponible y recarga el listado', async () => {
    component.reservaForm.setValue({
      usuario: 3,
      fecha: '2026-12-10',
      hora_inicio: '13:00',
      hora_fin: '14:00',
      estado: 'Confirmada',
    });

    component.guardarReserva();

    const postReq = httpMock.expectOne((r) => r.url.endsWith('/reservas/') && r.method === 'POST');
    expect(postReq.request.body).toEqual({
      usuario: 3,
      fecha: '2026-12-10',
      hora_inicio: '13:00:00',
      hora_fin: '14:00:00',
      estado: 'Confirmada',
    });
    postReq.flush({ id: 3 });

    const reloadReq = httpMock.expectOne((r) => r.url.endsWith('/reservas/') && r.method === 'GET');
    reloadReq.flush([
      ...reservasBase,
      {
        id: 3,
        usuario: 3,
        usuario_nombre: 'Luis',
        fecha: '2026-12-10',
        hora_inicio: '13:00:00',
        hora_fin: '14:00:00',
        estado: 'Confirmada',
      },
    ]);

    await fixture.whenStable();
    expect(component.mensajeExito).toBe('Reserva registrada con éxito.');
    expect(component.reservas.length).toBe(3);
  });

  it('muestra mensaje de error si falla la creación en el servidor', async () => {
    component.reservaForm.setValue({
      usuario: 2,
      fecha: '2026-12-11',
      hora_inicio: '10:00',
      hora_fin: '11:00',
      estado: 'Confirmada',
    });

    component.guardarReserva();

    const postReq = httpMock.expectOne((r) => r.url.endsWith('/reservas/') && r.method === 'POST');
    postReq.flush({ error: 'No se pudo registrar la reserva.' }, { status: 400, statusText: 'Bad Request' });

    await fixture.whenStable();
    expect(component.mensajeError).toBe('No se pudo registrar la reserva.');
  });
});