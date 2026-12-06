import {
  Router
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
  NgClass,
  NgForOf,
  NgIf,
  SlicePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
  ɵɵpipe,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-B472F5J3.js";

// src/app/components/usuarios/usuarios.ts
function UsuariosComponent_section_0_div_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.mensajeConsulta, " ");
  }
}
function UsuariosComponent_section_0_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "span", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 36);
    \u0275\u0275listener("click", function UsuariosComponent_section_0_div_37_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmarReservaSi());
    });
    \u0275\u0275text(4, " S\xED, reservar ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.mensajeConsulta);
  }
}
function UsuariosComponent_section_0_div_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.mensajeReservaUsuario, " ");
  }
}
function UsuariosComponent_section_0_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorReservaUsuario, " ");
  }
}
function UsuariosComponent_section_0_ng_container_46_tr_14_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function UsuariosComponent_section_0_ng_container_46_tr_14_button_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const r_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cancelarMiReserva(r_r5));
    });
    \u0275\u0275text(1, " Cancelar ");
    \u0275\u0275elementEnd();
  }
}
function UsuariosComponent_section_0_ng_container_46_tr_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "slice");
    \u0275\u0275pipe(6, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "span", 46);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 42);
    \u0275\u0275template(11, UsuariosComponent_section_0_ng_container_46_tr_14_button_11_Template, 2, 0, "button", 47);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r5.fecha);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind3(5, 6, r_r5.hora_inicio, 0, 5), " - ", \u0275\u0275pipeBind3(6, 10, r_r5.hora_fin, 0, 5));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", r_r5.estado === "Cancelada" ? "bg-danger" : "bg-success");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r5.estado, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", r_r5.estado !== "Cancelada");
  }
}
function UsuariosComponent_section_0_ng_container_46_div_16_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275listener("click", function UsuariosComponent_section_0_ng_container_46_div_16_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const r_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cancelarMiReserva(r_r7));
    });
    \u0275\u0275text(1, " Cancelar ");
    \u0275\u0275elementEnd();
  }
}
function UsuariosComponent_section_0_ng_container_46_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "div", 50)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 46);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 51);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "slice");
    \u0275\u0275pipe(9, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, UsuariosComponent_section_0_ng_container_46_div_16_button_10_Template, 2, 0, "button", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r7 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r7.fecha);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", r_r7.estado === "Cancelada" ? "bg-danger" : "bg-success");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r7.estado, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Horario: ", \u0275\u0275pipeBind3(8, 6, r_r7.hora_inicio, 0, 5), " - ", \u0275\u0275pipeBind3(9, 10, r_r7.hora_fin, 0, 5), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", r_r7.estado !== "Cancelada");
  }
}
function UsuariosComponent_section_0_ng_container_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 39)(2, "table", 40)(3, "thead", 41)(4, "tr")(5, "th");
    \u0275\u0275text(6, "Fecha");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Ingreso - Egreso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Estado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 42);
    \u0275\u0275text(12, "Acci\xF3n");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "tbody");
    \u0275\u0275template(14, UsuariosComponent_section_0_ng_container_46_tr_14_Template, 12, 14, "tr", 43);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 44);
    \u0275\u0275template(16, UsuariosComponent_section_0_ng_container_46_div_16_Template, 11, 14, "div", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(14);
    \u0275\u0275property("ngForOf", ctx_r1.misReservas);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.misReservas);
  }
}
function UsuariosComponent_section_0_ng_template_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 54);
    \u0275\u0275text(1, "Todav\xEDa no tienes reservas registradas.");
    \u0275\u0275elementEnd();
  }
}
function UsuariosComponent_section_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 2)(1, "div", 3)(2, "div", 4);
    \u0275\u0275text(3, " Bienvenido/a, ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 5);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 6)(9, "span");
    \u0275\u0275text(10, "Tel\xE9fono para llamar y realizar reservas:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "a", 7);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 8)(14, "div", 9)(15, "div", 10)(16, "div", 11)(17, "h2", 12);
    \u0275\u0275text(18, "Consultar Disponibilidad");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 13)(20, "form", 14);
    \u0275\u0275listener("ngSubmit", function UsuariosComponent_section_0_Template_form_ngSubmit_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.consultarDisponibilidad());
    });
    \u0275\u0275elementStart(21, "div", 15)(22, "label", 16);
    \u0275\u0275text(23, "Fecha *");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 18)(26, "label", 19);
    \u0275\u0275text(27, "Hora ingreso *");
    \u0275\u0275elementEnd();
    \u0275\u0275element(28, "input", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 18)(30, "label", 21);
    \u0275\u0275text(31, "Hora egreso *");
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "input", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 23)(34, "button", 24);
    \u0275\u0275text(35, "Consultar");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(36, UsuariosComponent_section_0_div_36_Template, 2, 1, "div", 25)(37, UsuariosComponent_section_0_div_37_Template, 5, 1, "div", 26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 27)(39, "div", 10)(40, "div", 28)(41, "h2", 12);
    \u0275\u0275text(42, "Mis Reservas");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 29);
    \u0275\u0275template(44, UsuariosComponent_section_0_div_44_Template, 2, 1, "div", 30)(45, UsuariosComponent_section_0_div_45_Template, 2, 1, "div", 31)(46, UsuariosComponent_section_0_ng_container_46_Template, 17, 2, "ng-container", 32)(47, UsuariosComponent_section_0_ng_template_47_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const sinReservas_r8 = \u0275\u0275reference(48);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.usuarioActivo.nombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r1.usuarioActivo.email, ")");
    \u0275\u0275advance(4);
    \u0275\u0275property("href", ctx_r1.telefonoHref, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.telefonoReservas, " ");
    \u0275\u0275advance(8);
    \u0275\u0275property("formGroup", ctx_r1.disponibilidadForm);
    \u0275\u0275advance(16);
    \u0275\u0275property("ngIf", ctx_r1.estadoConsulta === "ocupado");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.estadoConsulta === "disponible");
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.mensajeReservaUsuario);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.errorReservaUsuario);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.misReservas.length > 0)("ngIfElse", sinReservas_r8);
  }
}
var UsuariosComponent = class _UsuariosComponent {
  fb;
  apiService;
  authService;
  router;
  cdr;
  telefonoReservas = "+54 351 555 0190";
  telefonoHref = "tel:+543515550190";
  usuarioActivo = null;
  misReservas = [];
  disponibilidadForm;
  estadoConsulta = "ninguno";
  mensajeConsulta = "";
  reservaPendienteConfirmacion = null;
  mensajeReservaUsuario = "";
  errorReservaUsuario = "";
  constructor(fb, apiService, authService, router, cdr) {
    this.fb = fb;
    this.apiService = apiService;
    this.authService = authService;
    this.router = router;
    this.cdr = cdr;
    this.disponibilidadForm = this.fb.group({
      fecha: ["", [Validators.required]],
      hora_inicio: ["", [Validators.required]],
      hora_fin: ["", [Validators.required]]
    });
    this.disponibilidadForm.valueChanges.subscribe(() => {
      this.estadoConsulta = "ninguno";
      this.mensajeConsulta = "";
      this.reservaPendienteConfirmacion = null;
    });
  }
  ngOnInit() {
    this.usuarioActivo = this.authService.getUsuarioActual();
    if (!this.usuarioActivo) {
      this.router.navigate(["/login"]);
      return;
    }
    if (this.usuarioActivo.rol === "admin") {
      this.router.navigate(["/reservas"]);
      return;
    }
    this.cargarMisReservas();
  }
  cargarMisReservas() {
    if (!this.usuarioActivo?.id)
      return;
    this.apiService.getReservas(this.usuarioActivo.id).subscribe({
      next: (data) => {
        this.misReservas = data;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorReservaUsuario = "No se pudieron cargar tus reservas.";
        this.cdr.markForCheck();
      }
    });
  }
  cancelarMiReserva(reserva) {
    if (!reserva.id)
      return;
    this.mensajeReservaUsuario = "";
    this.errorReservaUsuario = "";
    this.apiService.updateReserva(reserva.id, { estado: "Cancelada" }).subscribe({
      next: () => {
        this.mensajeReservaUsuario = "Reserva cancelada correctamente.";
        this.cargarMisReservas();
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorReservaUsuario = "No se pudo cancelar la reserva.";
        this.cdr.markForCheck();
      }
    });
  }
  consultarDisponibilidad() {
    this.estadoConsulta = "ninguno";
    this.mensajeConsulta = "";
    this.reservaPendienteConfirmacion = null;
    if (this.disponibilidadForm.invalid) {
      this.disponibilidadForm.markAllAsTouched();
      this.estadoConsulta = "ocupado";
      this.mensajeConsulta = "Selecciona una fecha, hora de ingreso y hora de egreso.";
      return;
    }
    const { fecha, hora_inicio, hora_fin } = this.disponibilidadForm.value;
    const inicioNorm = this.normalizarHora(hora_inicio);
    const finNorm = this.normalizarHora(hora_fin);
    if (finNorm <= inicioNorm) {
      this.estadoConsulta = "ocupado";
      this.mensajeConsulta = "La hora de egreso debe ser posterior a la hora de ingreso.";
      return;
    }
    this.apiService.consultarDisponibilidad(fecha, inicioNorm, finNorm).subscribe({
      next: (res) => {
        if (!res.disponible) {
          this.estadoConsulta = "ocupado";
          this.mensajeConsulta = "Este horario no est\xE1 disponible.";
        } else {
          this.estadoConsulta = "disponible";
          this.mensajeConsulta = "Hay disponibilidad. \xBFDesea hacer una reserva?";
          this.reservaPendienteConfirmacion = {
            fecha,
            hora_inicio: inicioNorm,
            hora_fin: finNorm
          };
        }
        this.cdr.markForCheck();
      },
      error: () => {
        this.estadoConsulta = "ocupado";
        this.mensajeConsulta = "No se pudo consultar la disponibilidad.";
        this.cdr.markForCheck();
      }
    });
  }
  confirmarReservaSi() {
    if (!this.reservaPendienteConfirmacion)
      return;
    if (!this.usuarioActivo?.id) {
      this.errorReservaUsuario = "Tu sesi\xF3n es inv\xE1lida. Vuelve a iniciar sesi\xF3n.";
      return;
    }
    this.apiService.createReserva({
      usuario: this.usuarioActivo.id,
      fecha: this.reservaPendienteConfirmacion.fecha,
      hora_inicio: this.reservaPendienteConfirmacion.hora_inicio,
      hora_fin: this.reservaPendienteConfirmacion.hora_fin,
      estado: "Confirmada"
    }).subscribe({
      next: () => {
        this.mensajeReservaUsuario = "Reserva agregada a la Lista de Reservas.";
        this.estadoConsulta = "ninguno";
        this.mensajeConsulta = "";
        this.reservaPendienteConfirmacion = null;
        this.disponibilidadForm.reset();
        this.cargarMisReservas();
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.estadoConsulta = "ocupado";
        if (err?.status === 0) {
          this.mensajeConsulta = "No se pudo conectar con el servidor. Intenta nuevamente m\xE1s tarde.";
        } else {
          this.mensajeConsulta = err?.error?.non_field_errors?.[0] || err?.error?.error || "No se pudo crear la reserva. Intenta nuevamente.";
        }
        this.cdr.markForCheck();
      }
    });
  }
  normalizarHora(hora) {
    if (!hora)
      return "";
    return hora.length === 5 ? `${hora}:00` : hora;
  }
  static \u0275fac = function UsuariosComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UsuariosComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsuariosComponent, selectors: [["app-usuarios"]], decls: 1, vars: 1, consts: [["sinReservas", ""], ["class", "container my-3 my-md-4", 4, "ngIf"], [1, "container", "my-3", "my-md-4"], [1, "alert", "alert-light", "border", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-2", "mb-3", "mb-md-4"], [1, "text-break"], [1, "text-muted", "small"], [1, "d-flex", "flex-wrap", "align-items-center", "gap-2"], [1, "btn", "btn-sm", "btn-outline-primary", "fw-semibold", 3, "href"], [1, "row", "g-3", "g-md-4"], [1, "col-12", "col-lg-5"], [1, "card", "shadow-sm", "h-100"], [1, "card-header", "bg-primary", "text-white"], [1, "h6", "mb-0"], [1, "card-body", "p-3", "p-md-4"], [1, "row", "g-3", 3, "ngSubmit", "formGroup"], [1, "col-12"], ["for", "dispFecha", 1, "form-label", "small", "mb-1"], ["id", "dispFecha", "type", "date", "formControlName", "fecha", 1, "form-control"], [1, "col-12", "col-sm-6"], ["for", "dispInicio", 1, "form-label", "small", "mb-1"], ["id", "dispInicio", "type", "time", "formControlName", "hora_inicio", 1, "form-control"], ["for", "dispFin", 1, "form-label", "small", "mb-1"], ["id", "dispFin", "type", "time", "formControlName", "hora_fin", 1, "form-control"], [1, "col-12", "d-grid"], ["type", "submit", 1, "btn", "btn-dark"], ["class", "alert alert-warning mt-3 mb-0 small fw-semibold", 4, "ngIf"], ["class", "alert alert-success mt-3 mb-0 small d-flex justify-content-between align-items-center flex-wrap gap-2", 4, "ngIf"], [1, "col-12", "col-lg-7"], [1, "card-header", "bg-light"], [1, "card-body", "p-0"], ["class", "alert alert-success m-3 mb-0 small", 4, "ngIf"], ["class", "alert alert-danger m-3 mb-0 small", 4, "ngIf"], [4, "ngIf", "ngIfElse"], [1, "alert", "alert-warning", "mt-3", "mb-0", "small", "fw-semibold"], [1, "alert", "alert-success", "mt-3", "mb-0", "small", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-2"], [1, "fw-semibold"], ["type", "button", 1, "btn", "btn-sm", "btn-success", "flex-fill", "flex-sm-grow-0", "px-3", 3, "click"], [1, "alert", "alert-success", "m-3", "mb-0", "small"], [1, "alert", "alert-danger", "m-3", "mb-0", "small"], [1, "table-responsive", "d-none", "d-md-block"], [1, "table", "table-striped", "align-middle", "mb-0"], [1, "table-light"], [1, "text-end"], [4, "ngFor", "ngForOf"], [1, "d-md-none", "p-2", "p-sm-3", "d-flex", "flex-column", "gap-2"], ["class", "border rounded p-2 p-sm-3 bg-white", 4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], ["type", "button", "class", "btn btn-sm btn-warning", 3, "click", 4, "ngIf"], ["type", "button", 1, "btn", "btn-sm", "btn-warning", 3, "click"], [1, "border", "rounded", "p-2", "p-sm-3", "bg-white"], [1, "d-flex", "justify-content-between", "align-items-center", "gap-2", "mb-2"], [1, "small", "text-muted", "mb-2"], ["type", "button", "class", "btn btn-sm btn-warning w-100", 3, "click", 4, "ngIf"], ["type", "button", 1, "btn", "btn-sm", "btn-warning", "w-100", 3, "click"], [1, "text-muted", "p-3", "mb-0", "small"]], template: function UsuariosComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, UsuariosComponent_section_0_Template, 49, 11, "section", 1);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.usuarioActivo);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, SlicePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsuariosComponent, [{
    type: Component,
    args: [{ selector: "app-usuarios", standalone: true, imports: [CommonModule, ReactiveFormsModule], template: `<section class="container my-3 my-md-4" *ngIf="usuarioActivo">
  <div class="alert alert-light border d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3 mb-md-4">
    <div class="text-break">
      Bienvenido/a, <strong>{{ usuarioActivo.nombre }}</strong>
      <span class="text-muted small">({{ usuarioActivo.email }})</span>
    </div>
    <div class="d-flex flex-wrap align-items-center gap-2">
      <span>Tel\xE9fono para llamar y realizar reservas:</span>
      <a [href]="telefonoHref" class="btn btn-sm btn-outline-primary fw-semibold">
        {{ telefonoReservas }}
      </a>
    </div>
  </div>

  <div class="row g-3 g-md-4">
    <!-- Consultar disponibilidad -->
    <div class="col-12 col-lg-5">
      <div class="card shadow-sm h-100">
        <div class="card-header bg-primary text-white">
          <h2 class="h6 mb-0">Consultar Disponibilidad</h2>
        </div>
        <div class="card-body p-3 p-md-4">
          <form [formGroup]="disponibilidadForm" (ngSubmit)="consultarDisponibilidad()" class="row g-3">
            <div class="col-12">
              <label for="dispFecha" class="form-label small mb-1">Fecha *</label>
              <input id="dispFecha" type="date" formControlName="fecha" class="form-control" />
            </div>
            <div class="col-12 col-sm-6">
              <label for="dispInicio" class="form-label small mb-1">Hora ingreso *</label>
              <input id="dispInicio" type="time" formControlName="hora_inicio" class="form-control" />
            </div>
            <div class="col-12 col-sm-6">
              <label for="dispFin" class="form-label small mb-1">Hora egreso *</label>
              <input id="dispFin" type="time" formControlName="hora_fin" class="form-control" />
            </div>
            <div class="col-12 d-grid">
              <button type="submit" class="btn btn-dark">Consultar</button>
            </div>
          </form>

          <div *ngIf="estadoConsulta === 'ocupado'" class="alert alert-warning mt-3 mb-0 small fw-semibold">
            {{ mensajeConsulta }}
          </div>

          <div
            *ngIf="estadoConsulta === 'disponible'"
            class="alert alert-success mt-3 mb-0 small d-flex justify-content-between align-items-center flex-wrap gap-2"
          >
            <span class="fw-semibold">{{ mensajeConsulta }}</span>
            <button
              type="button"
              class="btn btn-sm btn-success flex-fill flex-sm-grow-0 px-3"
              (click)="confirmarReservaSi()"
            >
              S\xED, reservar
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Mis reservas -->
    <div class="col-12 col-lg-7">
      <div class="card shadow-sm h-100">
        <div class="card-header bg-light">
          <h2 class="h6 mb-0">Mis Reservas</h2>
        </div>
        <div class="card-body p-0">
          <div *ngIf="mensajeReservaUsuario" class="alert alert-success m-3 mb-0 small">
            {{ mensajeReservaUsuario }}
          </div>
          <div *ngIf="errorReservaUsuario" class="alert alert-danger m-3 mb-0 small">
            {{ errorReservaUsuario }}
          </div>

          <ng-container *ngIf="misReservas.length > 0; else sinReservas">
            <!-- Vista escritorio / tablet -->
            <div class="table-responsive d-none d-md-block">
              <table class="table table-striped align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Fecha</th>
                    <th>Ingreso - Egreso</th>
                    <th>Estado</th>
                    <th class="text-end">Acci\xF3n</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let r of misReservas">
                    <td>{{ r.fecha }}</td>
                    <td>{{ r.hora_inicio | slice:0:5 }} - {{ r.hora_fin | slice:0:5 }}</td>
                    <td>
                      <span class="badge" [ngClass]="r.estado === 'Cancelada' ? 'bg-danger' : 'bg-success'">
                        {{ r.estado }}
                      </span>
                    </td>
                    <td class="text-end">
                      <button
                        *ngIf="r.estado !== 'Cancelada'"
                        type="button"
                        class="btn btn-sm btn-warning"
                        (click)="cancelarMiReserva(r)"
                      >
                        Cancelar
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Vista m\xF3vil -->
            <div class="d-md-none p-2 p-sm-3 d-flex flex-column gap-2">
              <div class="border rounded p-2 p-sm-3 bg-white" *ngFor="let r of misReservas">
                <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
                  <strong>{{ r.fecha }}</strong>
                  <span class="badge" [ngClass]="r.estado === 'Cancelada' ? 'bg-danger' : 'bg-success'">
                    {{ r.estado }}
                  </span>
                </div>
                <div class="small text-muted mb-2">
                  Horario: {{ r.hora_inicio | slice:0:5 }} - {{ r.hora_fin | slice:0:5 }}
                </div>
                <button
                  *ngIf="r.estado !== 'Cancelada'"
                  type="button"
                  class="btn btn-sm btn-warning w-100"
                  (click)="cancelarMiReserva(r)"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </ng-container>

          <ng-template #sinReservas>
            <p class="text-muted p-3 mb-0 small">Todav\xEDa no tienes reservas registradas.</p>
          </ng-template>
        </div>
      </div>
    </div>
  </div>
</section>` }]
  }], () => [{ type: FormBuilder }, { type: ApiService }, { type: AuthService }, { type: Router }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsuariosComponent, { className: "UsuariosComponent", filePath: "src/app/components/usuarios/usuarios.ts", lineNumber: 15 });
})();
export {
  UsuariosComponent
};
//# sourceMappingURL=chunk-S3G6F53M.js.map
