import {
  Router,
  RouterLink
} from "./chunk-Y2CHCLSV.js";
import {
  AuthService
} from "./chunk-P7YFRM3X.js";
import {
  ApiService,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-ENCUUFRR.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  NgIf,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-B472F5J3.js";

// src/app/components/login/login.ts
function LoginComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1, " Este campo es obligatorio. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1, " Ingresa tu contrase\xF1a. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorLogin, " ");
  }
}
var LoginComponent = class _LoginComponent {
  fb;
  apiService;
  authService;
  router;
  cdr;
  loginForm;
  errorLogin = "";
  cargando = false;
  constructor(fb, apiService, authService, router, cdr) {
    this.fb = fb;
    this.apiService = apiService;
    this.authService = authService;
    this.router = router;
    this.cdr = cdr;
    this.loginForm = this.fb.group({
      identificador: ["", [Validators.required]],
      password: ["", [Validators.required]]
    });
  }
  iniciarSesion() {
    this.errorLogin = "";
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorLogin = "Ingresa tu correo o nombre y tu contrase\xF1a.";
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
          this.errorLogin = "No se recibi\xF3 el token de sesi\xF3n.";
          this.cdr.markForCheck();
          return;
        }
        this.authService.setToken(res.token);
        this.authService.setUsuarioActual(res.usuario);
        this.cargando = false;
        this.cdr.markForCheck();
        if (res.usuario.rol === "admin") {
          this.router.navigate(["/reservas"]);
        } else {
          this.router.navigate(["/usuario"]);
        }
      },
      error: (err) => {
        this.cargando = false;
        this.errorLogin = err?.status === 0 ? "No se pudo conectar con el servidor. Verifica que el backend est\xE9 en ejecuci\xF3n." : err?.error?.error || "Usuario o contrase\xF1a incorrectos.";
        this.cdr.markForCheck();
      }
    });
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 25, vars: 6, consts: [[1, "container", "my-3", "my-md-5", 2, "max-width", "440px"], [1, "card", "shadow-sm"], [1, "card-header", "bg-dark", "text-white", "text-center"], [1, "h5", "mb-0"], [1, "card-body", "p-3", "p-md-4"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "mb-3"], ["for", "identificador", 1, "form-label"], ["id", "identificador", "type", "text", "autocomplete", "username", "autocapitalize", "none", "formControlName", "identificador", "placeholder", "Ej.: agustina@correo.com", 1, "form-control"], ["class", "text-danger small mt-1", 4, "ngIf"], ["for", "password", 1, "form-label"], ["autocomplete", "current-password", "id", "password", "type", "password", "formControlName", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 1, "form-control"], ["class", "alert alert-danger small py-2", 4, "ngIf"], [1, "d-grid", "mt-3"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "text-center", "small", "text-muted", "mt-3", "mb-0"], ["routerLink", "/registro", 1, "fw-semibold"], [1, "text-danger", "small", "mt-1"], [1, "alert", "alert-danger", "small", "py-2"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h2", 3);
      \u0275\u0275text(4, "Iniciar Sesi\xF3n");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 4)(6, "form", 5);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_6_listener() {
        return ctx.iniciarSesion();
      });
      \u0275\u0275elementStart(7, "div", 6)(8, "label", 7);
      \u0275\u0275text(9, "Correo electr\xF3nico o nombre");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "input", 8);
      \u0275\u0275template(11, LoginComponent_div_11_Template, 2, 0, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 6)(13, "label", 10);
      \u0275\u0275text(14, "Contrase\xF1a");
      \u0275\u0275elementEnd();
      \u0275\u0275element(15, "input", 11);
      \u0275\u0275template(16, LoginComponent_div_16_Template, 2, 0, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275template(17, LoginComponent_div_17_Template, 2, 1, "div", 12);
      \u0275\u0275elementStart(18, "div", 13)(19, "button", 14);
      \u0275\u0275text(20);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(21, "p", 15);
      \u0275\u0275text(22, " \xBFNo tienes cuenta? ");
      \u0275\u0275elementStart(23, "a", 16);
      \u0275\u0275text(24, "Reg\xEDstrate aqu\xED");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      let tmp_1_0;
      let tmp_2_0;
      \u0275\u0275advance(6);
      \u0275\u0275property("formGroup", ctx.loginForm);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ((tmp_1_0 = ctx.loginForm.get("identificador")) == null ? null : tmp_1_0.touched) && ((tmp_1_0 = ctx.loginForm.get("identificador")) == null ? null : tmp_1_0.invalid));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ((tmp_2_0 = ctx.loginForm.get("password")) == null ? null : tmp_2_0.touched) && ((tmp_2_0 = ctx.loginForm.get("password")) == null ? null : tmp_2_0.invalid));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorLogin);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.cargando);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.cargando ? "Ingresando..." : "Ingresar", " ");
    }
  }, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [CommonModule, ReactiveFormsModule, RouterLink], template: `<section class="container my-3 my-md-5" style="max-width: 440px;">
  <div class="card shadow-sm">
    <div class="card-header bg-dark text-white text-center">
      <h2 class="h5 mb-0">Iniciar Sesi\xF3n</h2>
    </div>
    <div class="card-body p-3 p-md-4">
      <form [formGroup]="loginForm" (ngSubmit)="iniciarSesion()" novalidate>
        <div class="mb-3">
          <label for="identificador" class="form-label">Correo electr\xF3nico o nombre</label>
          <input
            id="identificador"
            type="text"
            autocomplete="username"
            autocapitalize="none"
            formControlName="identificador"
            class="form-control"
            placeholder="Ej.: agustina@correo.com"
          />
          <div
            *ngIf="loginForm.get('identificador')?.touched && loginForm.get('identificador')?.invalid"
            class="text-danger small mt-1"
          >
            Este campo es obligatorio.
          </div>
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Contrase\xF1a</label>
          <input autocomplete="current-password"
            id="password"
            type="password"
            formControlName="password"
            class="form-control"
            placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
          />
          <div
            *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.invalid"
            class="text-danger small mt-1"
          >
            Ingresa tu contrase\xF1a.
          </div>
        </div>

        <div *ngIf="errorLogin" class="alert alert-danger small py-2">
          {{ errorLogin }}
        </div>

        <div class="d-grid mt-3">
          <button type="submit" class="btn btn-primary" [disabled]="cargando">
            {{ cargando ? 'Ingresando...' : 'Ingresar' }}
          </button>
        </div>
      </form>

      <p class="text-center small text-muted mt-3 mb-0">
        \xBFNo tienes cuenta?
        <a routerLink="/registro" class="fw-semibold">Reg\xEDstrate aqu\xED</a>
      </p>
    </div>
  </div>
</section>` }]
  }], () => [{ type: FormBuilder }, { type: ApiService }, { type: AuthService }, { type: Router }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/components/login/login.ts", lineNumber: 15 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-MTUM4RJP.js.map
