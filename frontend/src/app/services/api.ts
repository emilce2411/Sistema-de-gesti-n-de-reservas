import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  telefono?: string;
  password?: string;
  rol: 'cliente' | 'admin';
}

export interface ReservaPayload {
  cliente_nombre?: string;
  usuario?: number;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  estado: string;
}

export interface Reserva extends ReservaPayload {
  id?: number;
  usuario_nombre?: string;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.baseUrl}/usuarios/`);
  }

  createUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.baseUrl}/usuarios/`, usuario);
  }

  updateUsuario(id: number, usuario: Partial<Usuario>): Observable<Usuario> {
    return this.http.patch<Usuario>(`${this.baseUrl}/usuarios/${id}/`, usuario);
  }

  deleteUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/usuarios/${id}/`);
  }

  login(credenciales: { email?: string; nombre?: string; password: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/usuarios/login/`, credenciales);
  }

  getReservas(usuarioId?: number): Observable<Reserva[]> {
    let params = new HttpParams();
    if (usuarioId !== undefined && usuarioId !== null) {
      params = params.set('usuario_id', String(usuarioId));
    }
    return this.http.get<Reserva[]>(`${this.baseUrl}/reservas/`, { params });
  }
consultarDisponibilidad(
    fecha: string,
    horaInicio: string,
    horaFin: string
  ): Observable<{ disponible: boolean }> {
    const params = new HttpParams()
      .set('fecha', fecha)
      .set('hora_inicio', horaInicio)
      .set('hora_fin', horaFin);

    return this.http.get<{ disponible: boolean }>(
      `${this.baseUrl}/reservas/disponibilidad/`,
      { params }
    );
  }
  createReserva(reserva: ReservaPayload): Observable<Reserva> {
    return this.http.post<Reserva>(`${this.baseUrl}/reservas/`, reserva);
  }

  updateReserva(id: number, reserva: Partial<Reserva>): Observable<Reserva> {
    return this.http.patch<Reserva>(`${this.baseUrl}/reservas/${id}/`, reserva);
  }

  deleteReserva(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/reservas/${id}/`);
  }
}