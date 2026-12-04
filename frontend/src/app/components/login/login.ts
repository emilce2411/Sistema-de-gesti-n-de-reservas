import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorLogin = '';
  cargando = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.loginForm = this.fb.group({
      identificador: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  iniciarSesion(): void {
    this.errorLogin = '';
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorLogin = 'Ingresa tu correo o nombre y tu contraseña.';
      return;
    }

    this.cargando = true;
    const identificador = this.loginForm.value.identificador.trim();
    const { password } = this.loginForm.value;

    this.apiService.login({
      email: identificador,
      nombre: identificador,
      password
    }).subscribe({
      next: (res) => {
        if (!res.token) {
          this.cargando = false;
          this.errorLogin = 'No se recibió el token de sesión.';
          this.cdr.markForCheck();
          return;
        }
        this.authService.setToken(res.token);
        this.authService.setUsuarioActual(res.usuario);
        this.cargando = false;
        this.cdr.markForCheck();

        if (res.usuario.rol === 'admin') {
          this.router.navigate(['/reservas']);
        } else {
          this.router.navigate(['/usuario']);
        }
      },
      error: (err) => {
        this.cargando = false;
        this.errorLogin = err?.status === 0
          ? 'No se pudo conectar con el servidor. Verifica que el backend esté en ejecución.'
          : err?.error?.error || 'Usuario o contraseña incorrectos.';
        this.cdr.markForCheck();
      }
    });
  }
}