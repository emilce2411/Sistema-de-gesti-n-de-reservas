import { Injectable } from '@angular/core';
import { Usuario } from './api';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'smartbooking_usuario';
  private readonly tokenKey = 'smartbooking_token';

  getUsuarioActual(): Usuario | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Usuario;
    } catch {
      localStorage.removeItem(this.storageKey);
      return null;
    }
  }
  setUsuarioActual(usuario: Usuario): void {
    localStorage.setItem(this.storageKey, JSON.stringify(usuario));
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  cerrarSesion(): void {
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.tokenKey);
  }

  estaLogueado(): boolean {
    return this.getUsuarioActual() !== null && Boolean(this.getToken());
  }

  esAdmin(): boolean {
    return this.getUsuarioActual()?.rol === 'admin';
  }
}