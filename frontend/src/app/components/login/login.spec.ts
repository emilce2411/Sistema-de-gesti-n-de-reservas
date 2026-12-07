import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { LoginComponent } from './login';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('envía identificador y password y redirige a /reservas cuando el rol es admin', async () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.loginForm.setValue({
      identificador: 'admin@smartbooking.local',
      password: 'AdminPass123!',
    });
    component.iniciarSesion();

    const req = httpMock.expectOne((r) => r.url.endsWith('/usuarios/login/') && r.method === 'POST');
    expect(req.request.body).toEqual({
      email: 'admin@smartbooking.local',
      nombre: 'admin@smartbooking.local',
      password: 'AdminPass123!',
    });

    req.flush({
      token: 'token-admin-prueba',
      usuario: { id: 1, nombre: 'Admin Coworking', email: 'admin@smartbooking.local', rol: 'admin' },
    });

    await fixture.whenStable();
    expect(navigateSpy).toHaveBeenCalledWith(['/reservas']);
  });

  it('redirige a /usuario cuando el rol es cliente', async () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.loginForm.setValue({
      identificador: 'cliente@smartbooking.local',
      password: 'ClientePass123!',
    });
    component.iniciarSesion();

    const req = httpMock.expectOne((r) => r.url.endsWith('/usuarios/login/') && r.method === 'POST');
    req.flush({
      token: 'token-cliente-prueba',
      usuario: { id: 2, nombre: 'Cliente Prueba', email: 'cliente@smartbooking.local', rol: 'cliente' },
    });

    await fixture.whenStable();
    expect(navigateSpy).toHaveBeenCalledWith(['/usuario']);
  });

  it('muestra mensaje de error y no navega si el login falla', async () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.loginForm.setValue({
      identificador: 'cliente@smartbooking.local',
      password: 'ClaveIncorrecta',
    });
    component.iniciarSesion();

    const req = httpMock.expectOne((r) => r.url.endsWith('/usuarios/login/') && r.method === 'POST');
    req.flush({ error: 'Usuario o contraseña incorrectos.' }, { status: 401, statusText: 'Unauthorized' });

    await fixture.whenStable();
    expect(component.errorLogin).toBe('Usuario o contraseña incorrectos.');
    expect(navigateSpy).not.toHaveBeenCalled();
  });

  it('informa si el backend no está disponible', async () => {
    component.loginForm.setValue({
      identificador: 'admin@smartbooking.local',
      password: 'AdminPass123!',
    });
    component.iniciarSesion();

    const req = httpMock.expectOne((r) => r.url.endsWith('/usuarios/login/') && r.method === 'POST');
    req.error(new ProgressEvent('error'));

    await fixture.whenStable();
    expect(component.errorLogin).toBe(
      'No se pudo conectar con el servidor. Verifica que el backend esté en ejecución.'
    );
  });
});