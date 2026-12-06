import {
  Router,
  RouterLink,
  RouterOutlet,
  bootstrapApplication,
  provideRouter
} from "./chunk-Y2CHCLSV.js";
import {
  AuthService
} from "./chunk-P7YFRM3X.js";
import {
  CommonModule,
  Component,
  HttpErrorResponse,
  NgIf,
  catchError,
  inject,
  provideHttpClient,
  setClassMetadata,
  throwError,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate2
} from "./chunk-B472F5J3.js";

// src/app/app.routes.ts
var soloAdminGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.estaLogueado()) {
    auth.cerrarSesion();
    return router.createUrlTree(["/login"]);
  }
  const usuario = auth.getUsuarioActual();
  if (usuario?.rol === "admin")
    return true;
  return router.createUrlTree(["/usuario"]);
};
var soloUsuarioGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.estaLogueado()) {
    auth.cerrarSesion();
    return router.createUrlTree(["/login"]);
  }
  const usuario = auth.getUsuarioActual();
  if (usuario && usuario.rol !== "admin")
    return true;
  return router.createUrlTree(["/reservas"]);
};
var routes = [
  { path: "", redirectTo: "login", pathMatch: "full" },
  { path: "login", loadComponent: () => import("./chunk-MTUM4RJP.js").then((m) => m.LoginComponent) },
  { path: "registro", loadComponent: () => import("./chunk-YHLURZU2.js").then((m) => m.RegistroComponent) },
  { path: "reservas", loadComponent: () => import("./chunk-3TQXQDXH.js").then((m) => m.ReservasComponent), canActivate: [soloAdminGuard] },
  { path: "usuarios", loadComponent: () => import("./chunk-CZH5IXHR.js").then((m) => m.UsuariosAdminComponent), canActivate: [soloAdminGuard] },
  { path: "usuario", loadComponent: () => import("./chunk-S3G6F53M.js").then((m) => m.UsuariosComponent), canActivate: [soloUsuarioGuard] },
  { path: "**", redirectTo: "login" }
];

// src/app/services/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();
  const esRutaAuth = req.url.includes("/login") || req.url.includes("/registro") || req.url.includes("/usuarios") && req.method === "POST";
  const authReq = token && !esRutaAuth ? req.clone({
    setHeaders: {
      Authorization: `Token ${token}`
    }
  }) : req;
  return next(authReq).pipe(catchError((error) => {
    if (error instanceof HttpErrorResponse && error.status === 401 && !esRutaAuth) {
      authService.cerrarSesion();
      router.navigate(["/login"]);
    }
    return throwError(() => error);
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};

// src/app/app.ts
function App_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "a", 9);
    \u0275\u0275listener("click", function App_ng_container_8_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cerrarMenu());
    });
    \u0275\u0275text(2, " Iniciar sesi\xF3n ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 10);
    \u0275\u0275listener("click", function App_ng_container_8_Template_a_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cerrarMenu());
    });
    \u0275\u0275text(4, " Registrarse ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
function App_ng_template_9_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "a", 14);
    \u0275\u0275listener("click", function App_ng_template_9_ng_container_0_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cerrarMenu());
    });
    \u0275\u0275text(2, " Gestionar reservas ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 15);
    \u0275\u0275listener("click", function App_ng_template_9_ng_container_0_Template_a_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cerrarMenu());
    });
    \u0275\u0275text(4, " Gestionar usuarios ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
function App_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, App_ng_template_9_ng_container_0_Template, 5, 0, "ng-container", 11);
    \u0275\u0275elementStart(1, "span", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 13);
    \u0275\u0275listener("click", function App_ng_template_9_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.salir());
    });
    \u0275\u0275text(4, " Cerrar sesi\xF3n ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngIf", ctx_r1.authService.esAdmin());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", (tmp_3_0 = ctx_r1.authService.getUsuarioActual()) == null ? null : tmp_3_0.nombre, " (", ctx_r1.authService.esAdmin() ? "Administrador" : "Usuario", ") ");
  }
}
var App = class _App {
  authService;
  router;
  menuAbierto = false;
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
  }
  alternarMenu() {
    this.menuAbierto = !this.menuAbierto;
  }
  cerrarMenu() {
    this.menuAbierto = false;
  }
  salir() {
    this.cerrarMenu();
    this.authService.cerrarSesion();
    this.router.navigate(["/login"]);
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 12, vars: 6, consts: [["sesionIniciada", ""], [1, "navbar", "navbar-dark", "bg-dark", "px-3"], [1, "container-fluid", "px-0"], [1, "navbar-brand", "fw-semibold", "text-truncate", "me-2", 3, "click", "routerLink"], ["type", "button", "aria-label", "Abrir men\xFA", 1, "navbar-toggler", 3, "click"], [1, "navbar-toggler-icon"], [1, "collapse", "navbar-collapse", "mt-2"], [1, "d-flex", "flex-column", "align-items-stretch", "gap-2", "pt-2", "border-top", "border-secondary"], [4, "ngIf", "ngIfElse"], ["routerLink", "/login", 1, "btn", "btn-sm", "btn-outline-light", "w-100", "text-nowrap", 3, "click"], ["routerLink", "/registro", 1, "btn", "btn-sm", "btn-primary", "w-100", "text-nowrap", 3, "click"], [4, "ngIf"], [1, "text-light", "small", "text-break"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-warning", "w-100", "text-nowrap", 3, "click"], ["routerLink", "/reservas", 1, "btn", "btn-outline-light", "btn-sm", "w-100", "text-nowrap", 3, "click"], ["routerLink", "/usuarios", 1, "btn", "btn-outline-info", "btn-sm", "w-100", "text-nowrap", 3, "click"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "nav", 1)(1, "div", 2)(2, "a", 3);
      \u0275\u0275listener("click", function App_Template_a_click_2_listener() {
        return ctx.cerrarMenu();
      });
      \u0275\u0275text(3, " SmartBooking Coworking ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 4);
      \u0275\u0275listener("click", function App_Template_button_click_4_listener() {
        return ctx.alternarMenu();
      });
      \u0275\u0275element(5, "span", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 6)(7, "div", 7);
      \u0275\u0275template(8, App_ng_container_8_Template, 5, 0, "ng-container", 8)(9, App_ng_template_9_Template, 5, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(11, "router-outlet");
    }
    if (rf & 2) {
      const sesionIniciada_r5 = \u0275\u0275reference(10);
      \u0275\u0275advance(2);
      \u0275\u0275property("routerLink", ctx.authService.estaLogueado() ? ctx.authService.esAdmin() ? "/reservas" : "/usuario" : "/login");
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-expanded", ctx.menuAbierto);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("show", ctx.menuAbierto);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.authService.estaLogueado())("ngIfElse", sesionIniciada_r5);
    }
  }, dependencies: [CommonModule, NgIf, RouterOutlet, RouterLink], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", standalone: true, imports: [CommonModule, RouterOutlet, RouterLink], template: `<nav class="navbar navbar-dark bg-dark px-3">\r
  <div class="container-fluid px-0">\r
    <a\r
      class="navbar-brand fw-semibold text-truncate me-2"\r
      [routerLink]="authService.estaLogueado() ? (authService.esAdmin() ? '/reservas' : '/usuario') : '/login'"\r
      (click)="cerrarMenu()"\r
    >\r
      SmartBooking Coworking\r
    </a>\r
\r
    <button\r
      type="button"\r
      class="navbar-toggler"\r
      aria-label="Abrir men\xFA"\r
      [attr.aria-expanded]="menuAbierto"\r
      (click)="alternarMenu()"\r
    >\r
      <span class="navbar-toggler-icon"></span>\r
    </button>\r
\r
    <div class="collapse navbar-collapse mt-2" [class.show]="menuAbierto">\r
      <div class="d-flex flex-column align-items-stretch gap-2 pt-2 border-top border-secondary">\r
        <ng-container *ngIf="!authService.estaLogueado(); else sesionIniciada">\r
          <a\r
            routerLink="/login"\r
            class="btn btn-sm btn-outline-light w-100 text-nowrap"\r
            (click)="cerrarMenu()"\r
          >\r
            Iniciar sesi\xF3n\r
          </a>\r
          <a\r
            routerLink="/registro"\r
            class="btn btn-sm btn-primary w-100 text-nowrap"\r
            (click)="cerrarMenu()"\r
          >\r
            Registrarse\r
          </a>\r
        </ng-container>\r
\r
        <ng-template #sesionIniciada>\r
          <ng-container *ngIf="authService.esAdmin()">\r
            <a\r
              routerLink="/reservas"\r
              class="btn btn-outline-light btn-sm w-100 text-nowrap"\r
              (click)="cerrarMenu()"\r
            >\r
              Gestionar reservas\r
            </a>\r
            <a\r
              routerLink="/usuarios"\r
              class="btn btn-outline-info btn-sm w-100 text-nowrap"\r
              (click)="cerrarMenu()"\r
            >\r
              Gestionar usuarios\r
            </a>\r
          </ng-container>\r
\r
          <span class="text-light small text-break">\r
            {{ authService.getUsuarioActual()?.nombre }}\r
            ({{ authService.esAdmin() ? 'Administrador' : 'Usuario' }})\r
          </span>\r
\r
          <button\r
            type="button"\r
            class="btn btn-sm btn-outline-warning w-100 text-nowrap"\r
            (click)="salir()"\r
          >\r
            Cerrar sesi\xF3n\r
          </button>\r
        </ng-template>\r
      </div>\r
    </div>\r
  </div>\r
</nav>\r
\r
<router-outlet></router-outlet>` }]
  }], () => [{ type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 13 });
})();

// src/main.ts
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
