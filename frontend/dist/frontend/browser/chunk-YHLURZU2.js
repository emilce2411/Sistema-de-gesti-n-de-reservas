import {
  Router,
  RouterLink
} from "./chunk-Y2CHCLSV.js";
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

// src/app/components/registro/registro.ts
function RegistroComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1, " El nombre es obligatorio. ");
    \u0275\u0275elementEnd();
  }
}
function RegistroComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1, " Ingresa un correo electr\xF3nico v\xE1lido. ");
    \u0275\u0275elementEnd();
  }
}
function RegistroComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1, " Ingresa una contrase\xF1a (m\xEDnimo 4 caracteres). ");
    \u0275\u0275elementEnd();
  }
}
function RegistroComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.mensajeExito, " ");
  }
}
function RegistroComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorRegistro, " ");
  }
}
var RegistroComponent = class _RegistroComponent {
  fb;
  apiService;
  router;
  cdr;
  registroForm;
  mensajeExito = "";
  errorRegistro = "";
  guardando = false;
  constructor(fb, apiService, router, cdr) {
    this.fb = fb;
    this.apiService = apiService;
    this.router = router;
    this.cdr = cdr;
    this.registroForm = this.fb.group({
      nombre: ["", [Validators.required, Validators.minLength(2)]],
      email: ["", [Validators.required, Validators.email]],
      telefono: [""],
      password: ["", [Validators.required, Validators.minLength(8)]],
      rol: ["cliente", [Validators.required]]
    });
  }
  registrar() {
    this.mensajeExito = "";
    this.errorRegistro = "";
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      this.errorRegistro = "Completa todos los campos obligatorios correctamente.";
      return;
    }
    this.guardando = true;
    this.apiService.createUsuario(this.registroForm.value).subscribe({
      next: () => {
        this.guardando = false;
        this.mensajeExito = "Registro exitoso. Redirigiendo al inicio de sesi\xF3n...";
        this.registroForm.reset({ nombre: "", email: "", telefono: "", password: "", rol: "cliente" });
        this.cdr.markForCheck();
        setTimeout(() => this.router.navigate(["/login"]), 1200);
      },
      error: (err) => {
        this.guardando = false;
        this.errorRegistro = err?.error?.password?.[0] || err?.error?.email?.[0] || "No se pudo completar el registro. Verifica los datos.";
        this.cdr.markForCheck();
      }
    });
  }
  static \u0275fac = function RegistroComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RegistroComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegistroComponent, selectors: [["app-registro"]], decls: 35, vars: 8, consts: [[1, "container", "my-3", "my-md-5", 2, "max-width", "480px"], [1, "card", "shadow-sm"], [1, "card-header", "bg-primary", "text-white", "text-center"], [1, "h5", "mb-0"], [1, "card-body", "p-3", "p-md-4"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "mb-3"], ["for", "nombre", 1, "form-label"], ["autocomplete", "name", "id", "nombre", "type", "text", "formControlName", "nombre", "placeholder", "Ej.: Emilce Torres", 1, "form-control"], ["class", "text-danger small mt-1", 4, "ngIf"], ["for", "email", 1, "form-label"], ["autocomplete", "email", "id", "email", "type", "email", "formControlName", "email", "placeholder", "usuario@ejemplo.com", 1, "form-control"], ["for", "telefono", 1, "form-label"], ["id", "telefono", "type", "tel", "inputmode", "tel", "autocomplete", "tel", "formControlName", "telefono", "placeholder", "Ej.: 3515550190", 1, "form-control"], ["for", "password", 1, "form-label"], ["autocomplete", "new-password", "id", "password", "type", "password", "formControlName", "password", "placeholder", "M\xEDnimo 4 caracteres", 1, "form-control"], ["class", "alert alert-success small py-2", 4, "ngIf"], ["class", "alert alert-danger small py-2", 4, "ngIf"], [1, "d-grid", "mt-3"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "text-center", "small", "text-muted", "mt-3", "mb-0"], ["routerLink", "/login", 1, "fw-semibold"], [1, "text-danger", "small", "mt-1"], [1, "alert", "alert-success", "small", "py-2"], [1, "alert", "alert-danger", "small", "py-2"]], template: function RegistroComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h2", 3);
      \u0275\u0275text(4, "Crear Cuenta");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 4)(6, "form", 5);
      \u0275\u0275listener("ngSubmit", function RegistroComponent_Template_form_ngSubmit_6_listener() {
        return ctx.registrar();
      });
      \u0275\u0275elementStart(7, "div", 6)(8, "label", 7);
      \u0275\u0275text(9, "Nombre completo *");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "input", 8);
      \u0275\u0275template(11, RegistroComponent_div_11_Template, 2, 0, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 6)(13, "label", 10);
      \u0275\u0275text(14, "Correo electr\xF3nico *");
      \u0275\u0275elementEnd();
      \u0275\u0275element(15, "input", 11);
      \u0275\u0275template(16, RegistroComponent_div_16_Template, 2, 0, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 6)(18, "label", 12);
      \u0275\u0275text(19, "Tel\xE9fono");
      \u0275\u0275elementEnd();
      \u0275\u0275element(20, "input", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 6)(22, "label", 14);
      \u0275\u0275text(23, "Contrase\xF1a *");
      \u0275\u0275elementEnd();
      \u0275\u0275element(24, "input", 15);
      \u0275\u0275template(25, RegistroComponent_div_25_Template, 2, 0, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275template(26, RegistroComponent_div_26_Template, 2, 1, "div", 16)(27, RegistroComponent_div_27_Template, 2, 1, "div", 17);
      \u0275\u0275elementStart(28, "div", 18)(29, "button", 19);
      \u0275\u0275text(30);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "p", 20);
      \u0275\u0275text(32, " \xBFYa tienes cuenta? ");
      \u0275\u0275elementStart(33, "a", 21);
      \u0275\u0275text(34, "Inicia sesi\xF3n");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      let tmp_1_0;
      let tmp_2_0;
      let tmp_3_0;
      \u0275\u0275advance(6);
      \u0275\u0275property("formGroup", ctx.registroForm);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ((tmp_1_0 = ctx.registroForm.get("nombre")) == null ? null : tmp_1_0.touched) && ((tmp_1_0 = ctx.registroForm.get("nombre")) == null ? null : tmp_1_0.invalid));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ((tmp_2_0 = ctx.registroForm.get("email")) == null ? null : tmp_2_0.touched) && ((tmp_2_0 = ctx.registroForm.get("email")) == null ? null : tmp_2_0.invalid));
      \u0275\u0275advance(9);
      \u0275\u0275property("ngIf", ((tmp_3_0 = ctx.registroForm.get("password")) == null ? null : tmp_3_0.touched) && ((tmp_3_0 = ctx.registroForm.get("password")) == null ? null : tmp_3_0.invalid));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.mensajeExito);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorRegistro);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.guardando);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.guardando ? "Registrando..." : "Registrarme", " ");
    }
  }, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegistroComponent, [{
    type: Component,
    args: [{ selector: "app-registro", standalone: true, imports: [CommonModule, ReactiveFormsModule, RouterLink], template: `<section class="container my-3 my-md-5" style="max-width: 480px;">
  <div class="card shadow-sm">
    <div class="card-header bg-primary text-white text-center">
      <h2 class="h5 mb-0">Crear Cuenta</h2>
    </div>
    <div class="card-body p-3 p-md-4">
      <form [formGroup]="registroForm" (ngSubmit)="registrar()" novalidate>
        <div class="mb-3">
          <label for="nombre" class="form-label">Nombre completo *</label>
          <input autocomplete="name"
            id="nombre" 
            type="text"
            formControlName="nombre"
            class="form-control"
            placeholder="Ej.: Emilce Torres"
          />
          <div
            *ngIf="registroForm.get('nombre')?.touched && registroForm.get('nombre')?.invalid"
            class="text-danger small mt-1"
          >
            El nombre es obligatorio.
          </div>
        </div>

        <div class="mb-3">
          <label for="email" class="form-label">Correo electr\xF3nico *</label>
          <input autocomplete="email"
            id="email" 
            type="email"
            formControlName="email"
            class="form-control"
            placeholder="usuario@ejemplo.com"
          />
          <div
            *ngIf="registroForm.get('email')?.touched && registroForm.get('email')?.invalid"
            class="text-danger small mt-1"
          >
            Ingresa un correo electr\xF3nico v\xE1lido.
          </div>
        </div>

        <div class="mb-3">
          <label for="telefono" class="form-label">Tel\xE9fono</label>
          <input
            id="telefono"
            type="tel"
            inputmode="tel"
            autocomplete="tel"
            formControlName="telefono"
            class="form-control"
            placeholder="Ej.: 3515550190"
          />
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Contrase\xF1a *</label>
          <input autocomplete="new-password"
            id="password"
            type="password"
            formControlName="password"
            class="form-control"
            placeholder="M\xEDnimo 4 caracteres"
          />
          <div
            *ngIf="registroForm.get('password')?.touched && registroForm.get('password')?.invalid"
            class="text-danger small mt-1"
          >
            Ingresa una contrase\xF1a (m\xEDnimo 4 caracteres).
          </div>
        </div>

        <div *ngIf="mensajeExito" class="alert alert-success small py-2">
          {{ mensajeExito }}
        </div>
        <div *ngIf="errorRegistro" class="alert alert-danger small py-2">
          {{ errorRegistro }}
        </div>

        <div class="d-grid mt-3">
          <button type="submit" class="btn btn-primary" [disabled]="guardando">
            {{ guardando ? 'Registrando...' : 'Registrarme' }}
          </button>
        </div>
      </form>

      <p class="text-center small text-muted mt-3 mb-0">
        \xBFYa tienes cuenta?
        <a routerLink="/login" class="fw-semibold">Inicia sesi\xF3n</a>
      </p>
    </div>
  </div>
</section>` }]
  }], () => [{ type: FormBuilder }, { type: ApiService }, { type: Router }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegistroComponent, { className: "RegistroComponent", filePath: "src/app/components/registro/registro.ts", lineNumber: 14 });
})();
export {
  RegistroComponent
};
//# sourceMappingURL=chunk-YHLURZU2.js.map
