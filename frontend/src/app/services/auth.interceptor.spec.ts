import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from './auth';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let authService: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('no envía un token antiguo al endpoint de login', () => {
    authService.setToken('token-antiguo');
    http.post('/api/usuarios/login/', {}).subscribe();

    const request = httpMock.expectOne('/api/usuarios/login/');
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({ token: 'token-nuevo' });
  });

  it('no envía un token al registro público', () => {
    authService.setToken('token-antiguo');
    http.post('/api/usuarios/', {}).subscribe();

    const request = httpMock.expectOne('/api/usuarios/');
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({});
  });

  it('envía el token a endpoints protegidos', () => {
    authService.setToken('token-válido');
    http.get('/api/usuarios/1/').subscribe();

    const request = httpMock.expectOne('/api/usuarios/1/');
    expect(request.request.headers.get('Authorization')).toBe('Token token-válido');
    request.flush({});
  });
});