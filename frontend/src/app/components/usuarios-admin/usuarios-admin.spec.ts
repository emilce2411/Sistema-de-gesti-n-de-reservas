import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { UsuariosAdminComponent } from './usuarios-admin';
import { Usuario } from '../../services/api';

describe('UsuariosAdminComponent', () => {
  let fixture: ComponentFixture<UsuariosAdminComponent>;
  let component: UsuariosAdminComponent;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [UsuariosAdminComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(UsuariosAdminComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('carga y muestra los usuarios automáticamente al abrir la pantalla', async () => {
    const usuarios: Usuario[] = [
      {
        id: 1,
        nombre: 'Administradora de prueba',
        email: 'admin@example.com',
        rol: 'admin'
      }
    ];

    const request = httpMock.expectOne(
      (req) => req.url.endsWith('/usuarios/') && req.method === 'GET'
    );
    request.flush(usuarios);

    await fixture.whenStable();

    expect(component.usuarios).toEqual(usuarios);
    expect(component.cargando).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('Administradora de prueba');
  });
});
