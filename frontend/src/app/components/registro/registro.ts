import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class RegistroComponent {
  registroForm: FormGroup;
  mensajeExito = '';
  errorRegistro = '';
  guardando = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.registroForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: [''],
      password: ['', [Validators.required, Validators.minLength(8)]],
      rol: ['cliente', [Validators.required]]
    });
  }

  registrar(): void {
    this.mensajeExito = '';
    this.errorRegistro = '';

    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      this.errorRegistro = 'Completa todos los campos obligatorios correctamente.';
      return;
    }

    this.guardando = true;
    this.apiService.createUsuario(this.registroForm.value).subscribe({
      next: () => {
        this.guardando = false;
        this.mensajeExito = 'Registro exitoso. Redirigiendo al inicio de sesión...';
        this.registroForm.reset({ nombre: '', email: '', telefono: '', password: '', rol: 'cliente' });
        this.cdr.markForCheck();
        setTimeout(() => this.router.navigate(['/login']), 1200);
      },
      error: (err) => {
        this.guardando = false;
        this.errorRegistro =
          err?.error?.password?.[0] ||
          err?.error?.email?.[0] ||
          'No se pudo completar el registro. Verifica los datos.';
        this.cdr.markForCheck();
      }
    });
  }
}