import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { RegistroComponent } from './registro';

describe('RegistroComponent', () => {
  let component: RegistroComponent;
  let fixture: ComponentFixture<RegistroComponent>;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('no envía petición si la contraseña tiene menos de 8 caracteres', async () => {
    component.registroForm.setValue({
      nombre: 'Usuario Corto',
      email: 'corto@smartbooking.local',
      telefono: '3511000088',
      password: '1234',
      rol: 'cliente',
    });

    component.registrar();
    await fixture.whenStable();

    expect(component.registroForm.invalid).toBe(true);
    expect(component.errorRegistro).toBe('Completa todos los campos obligatorios correctamente.');
    httpMock.expectNone((r) => r.url.endsWith('/usuarios/') && r.method === 'POST');
  });

  it('envía los datos válidos, muestra mensaje de éxito y redirige a /login', async () => {
    vi.useFakeTimers();
    try {
      const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

      component.registroForm.setValue({
        nombre: 'Nuevo Cliente',
        email: 'nuevo@smartbooking.local',
        telefono: '3511000099',
        password: 'Password123!',
        rol: 'cliente',
      });

      component.registrar();

      const req = httpMock.expectOne((r) => r.url.endsWith('/usuarios/') && r.method === 'POST');
      expect(req.request.body).toEqual({
        nombre: 'Nuevo Cliente',
        email: 'nuevo@smartbooking.local',
        telefono: '3511000099',
        password: 'Password123!',
        rol: 'cliente',
      });

      req.flush({
        id: 10,
        nombre: 'Nuevo Cliente',
        email: 'nuevo@smartbooking.local',
        rol: 'cliente',
      });

      expect(component.mensajeExito).toBe('Registro exitoso. Redirigiendo al inicio de sesión...');

      await vi.advanceTimersByTimeAsync(1200);
      expect(navigateSpy).toHaveBeenCalledWith(['/login']);
    } finally {
      vi.useRealTimers();
    }
  });

  it('muestra el error devuelto por el backend si falla el registro', async () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.registroForm.setValue({
      nombre: 'Repetido',
      email: 'repetido@smartbooking.local',
      telefono: '3511000077',
      password: 'Password123!',
      rol: 'cliente',
    });

    component.registrar();

    const req = httpMock.expectOne((r) => r.url.endsWith('/usuarios/') && r.method === 'POST');
    req.flush(
      { password: ['La contraseña debe tener al menos 8 caracteres.'] },
      { status: 400, statusText: 'Bad Request' }
    );

    await fixture.whenStable();
    expect(component.errorRegistro).toBe('La contraseña debe tener al menos 8 caracteres.');
    expect(navigateSpy).not.toHaveBeenCalled();
  });
});