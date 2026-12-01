import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { AuthService } from './services/auth';

const soloAdminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.estaLogueado()) {
    auth.cerrarSesion();
    return router.createUrlTree(['/login']);
  }
  const usuario = auth.getUsuarioActual();
  if (usuario?.rol === 'admin') return true;
  return router.createUrlTree(['/usuario']);
};

const soloUsuarioGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.estaLogueado()) {
    auth.cerrarSesion();
    return router.createUrlTree(['/login']);
  }
  const usuario = auth.getUsuarioActual();
  if (usuario && usuario.rol !== 'admin') return true;
  return router.createUrlTree(['/reservas']);
};

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/login/login').then((m) => m.LoginComponent) },
  { path: 'registro', loadComponent: () => import('./components/registro/registro').then((m) => m.RegistroComponent) },
  { path: 'reservas', loadComponent: () => import('./components/reservas/reservas').then((m) => m.ReservasComponent), canActivate: [soloAdminGuard] },
  { path: 'usuarios', loadComponent: () => import('./components/usuarios-admin/usuarios-admin').then((m) => m.UsuariosAdminComponent), canActivate: [soloAdminGuard] },
  { path: 'usuario', loadComponent: () => import('./components/usuarios/usuarios').then((m) => m.UsuariosComponent), canActivate: [soloUsuarioGuard] },
  { path: '**', redirectTo: 'login' },
];

