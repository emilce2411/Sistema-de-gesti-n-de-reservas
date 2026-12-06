import {
  AuthService
} from "./chunk-P7YFRM3X.js";
import {
  ApiService,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-ENCUUFRR.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  NgForOf,
  NgIf,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-B472F5J3.js";

// src/app/components/usuarios-admin/usuarios-admin.ts
function UsuariosAdminComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 13);
    \u0275\u0275listener("click", function UsuariosAdminComponent_div_10_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.mensajeExito = "");
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.mensajeExito, " ");
  }
}
function UsuariosAdminComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 13);
    \u0275\u0275listener("click", function UsuariosAdminComponent_div_11_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.mensajeError = "");
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.mensajeError, " ");
  }
}
function UsuariosAdminComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 16);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Cargando usuarios...");
    \u0275\u0275elementEnd()();
  }
}
function UsuariosAdminComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1, " No hay usuarios registrados para mostrar. ");
    \u0275\u0275elementEnd();
  }
}
function UsuariosAdminComponent_div_14_div_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1, "T\xFA");
    \u0275\u0275elementEnd();
  }
}
function UsuariosAdminComponent_div_14_div_1_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "label", 35);
    \u0275\u0275text(2, "Rol");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 36);
    \u0275\u0275twoWayListener("ngModelChange", function UsuariosAdminComponent_div_14_div_1_div_13_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const usuario_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.rolesSeleccionados[usuario_r6.id], $event) || (ctx_r1.rolesSeleccionados[usuario_r6.id] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(4, "option", 37);
    \u0275\u0275text(5, "cliente");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "option", 38);
    \u0275\u0275text(7, "admin");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const usuario_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("for", "rol-movil-" + usuario_r6.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", "rol-movil-" + usuario_r6.id);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.rolesSeleccionados[usuario_r6.id]);
    \u0275\u0275property("disabled", ctx_r1.guardandoId === usuario_r6.id || ctx_r1.esUsuarioActual(usuario_r6));
  }
}
function UsuariosAdminComponent_div_14_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 21)(2, "div", 22)(3, "div", 23)(4, "h3", 24);
    \u0275\u0275text(5);
    \u0275\u0275template(6, UsuariosAdminComponent_div_14_div_1_span_6_Template, 2, 0, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 26);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 27);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 28);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, UsuariosAdminComponent_div_14_div_1_div_13_Template, 8, 4, "div", 29);
    \u0275\u0275elementStart(14, "div", 30)(15, "button", 31);
    \u0275\u0275listener("click", function UsuariosAdminComponent_div_14_div_1_Template_button_click_15_listener() {
      const usuario_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cambiarRol(usuario_r6));
    });
    \u0275\u0275text(16, " Guardar rol ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 32);
    \u0275\u0275listener("click", function UsuariosAdminComponent_div_14_div_1_Template_button_click_17_listener() {
      const usuario_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.eliminarUsuario(usuario_r6));
    });
    \u0275\u0275text(18, " Eliminar ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const usuario_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", usuario_r6.nombre, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.esUsuarioActual(usuario_r6));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(usuario_r6.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", usuario_r6.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Tel\xE9fono: ", usuario_r6.telefono || "-", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", usuario_r6.id !== void 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", usuario_r6.id === void 0 || ctx_r1.guardandoId === usuario_r6.id || ctx_r1.esUsuarioActual(usuario_r6) || ctx_r1.rolesSeleccionados[usuario_r6.id] === usuario_r6.rol);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", usuario_r6.id === void 0 || ctx_r1.guardandoId === usuario_r6.id || ctx_r1.esUsuarioActual(usuario_r6));
  }
}
function UsuariosAdminComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275template(1, UsuariosAdminComponent_div_14_div_1_Template, 19, 8, "div", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.usuarios);
  }
}
function UsuariosAdminComponent_div_15_tr_17_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1, "T\xFA");
    \u0275\u0275elementEnd();
  }
}
function UsuariosAdminComponent_div_15_tr_17_select_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 50);
    \u0275\u0275twoWayListener("ngModelChange", function UsuariosAdminComponent_div_15_tr_17_select_11_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const usuario_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.rolesSeleccionados[usuario_r9.id], $event) || (ctx_r1.rolesSeleccionados[usuario_r9.id] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(1, "option", 37);
    \u0275\u0275text(2, "cliente");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "option", 38);
    \u0275\u0275text(4, "admin");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const usuario_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.rolesSeleccionados[usuario_r9.id]);
    \u0275\u0275property("disabled", ctx_r1.guardandoId === usuario_r9.id || ctx_r1.esUsuarioActual(usuario_r9));
  }
}
function UsuariosAdminComponent_div_15_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 44);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 45);
    \u0275\u0275text(4);
    \u0275\u0275template(5, UsuariosAdminComponent_div_15_tr_17_span_5_Template, 2, 0, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 44);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 44);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275template(11, UsuariosAdminComponent_div_15_tr_17_select_11_Template, 5, 2, "select", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 42)(13, "div", 47)(14, "button", 48);
    \u0275\u0275listener("click", function UsuariosAdminComponent_div_15_tr_17_Template_button_click_14_listener() {
      const usuario_r9 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cambiarRol(usuario_r9));
    });
    \u0275\u0275text(15, " Guardar rol ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 49);
    \u0275\u0275listener("click", function UsuariosAdminComponent_div_15_tr_17_Template_button_click_16_listener() {
      const usuario_r9 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.eliminarUsuario(usuario_r9));
    });
    \u0275\u0275text(17, " Eliminar ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const usuario_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(usuario_r9.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", usuario_r9.nombre, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.esUsuarioActual(usuario_r9));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(usuario_r9.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(usuario_r9.telefono || "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", usuario_r9.id !== void 0);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", usuario_r9.id === void 0 || ctx_r1.guardandoId === usuario_r9.id || ctx_r1.esUsuarioActual(usuario_r9) || ctx_r1.rolesSeleccionados[usuario_r9.id] === usuario_r9.rol);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", usuario_r9.id === void 0 || ctx_r1.guardandoId === usuario_r9.id || ctx_r1.esUsuarioActual(usuario_r9));
  }
}
function UsuariosAdminComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "table", 40)(2, "thead", 41)(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Nombre");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Correo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Tel\xE9fono");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Rol");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 42);
    \u0275\u0275text(15, "Acciones");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275template(17, UsuariosAdminComponent_div_15_tr_17_Template, 18, 8, "tr", 43);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275property("ngForOf", ctx_r1.usuarios);
  }
}
var UsuariosAdminComponent = class _UsuariosAdminComponent {
  apiService = inject(ApiService);
  authService = inject(AuthService);
  cdr = inject(ChangeDetectorRef);
  usuarios = [];
  rolesSeleccionados = {};
  cargando = false;
  guardandoId = null;
  mensajeExito = "";
  mensajeError = "";
  ngOnInit() {
    this.cargarUsuarios();
  }
  cargarUsuarios() {
    this.cargando = true;
    this.mensajeError = "";
    this.apiService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.rolesSeleccionados = {};
        for (const u of data) {
          if (u.id !== void 0) {
            this.rolesSeleccionados[u.id] = u.rol === "admin" ? "admin" : "cliente";
          }
        }
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.cargando = false;
        this.mensajeError = err?.error?.error || err?.error?.detail || "No se pudieron cargar los usuarios.";
        this.cdr.markForCheck();
      }
    });
  }
  cambiarRol(usuario) {
    if (!usuario.id)
      return;
    const nuevoRol = this.rolesSeleccionados[usuario.id];
    if (!nuevoRol || nuevoRol === usuario.rol)
      return;
    this.guardandoId = usuario.id;
    this.mensajeExito = "";
    this.mensajeError = "";
    this.apiService.updateUsuario(usuario.id, { rol: nuevoRol }).subscribe({
      next: (actualizado) => {
        usuario.rol = actualizado.rol;
        this.rolesSeleccionados[usuario.id] = actualizado.rol === "admin" ? "admin" : "cliente";
        this.guardandoId = null;
        this.mensajeExito = `Rol de ${usuario.nombre} actualizado a "${actualizado.rol}".`;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.guardandoId = null;
        this.rolesSeleccionados[usuario.id] = usuario.rol === "admin" ? "admin" : "cliente";
        this.mensajeError = err?.error?.error || err?.error?.detail || "No se pudo actualizar el rol.";
        this.cdr.markForCheck();
      }
    });
  }
  eliminarUsuario(usuario) {
    if (!usuario.id)
      return;
    if (this.esUsuarioActual(usuario)) {
      this.mensajeError = "No puedes eliminar tu propia cuenta mientras est\xE1s en sesi\xF3n.";
      return;
    }
    const confirmar = window.confirm(`\xBFSeguro que deseas eliminar a ${usuario.nombre} (${usuario.email})?`);
    if (!confirmar)
      return;
    this.guardandoId = usuario.id;
    this.mensajeExito = "";
    this.mensajeError = "";
    this.apiService.deleteUsuario(usuario.id).subscribe({
      next: () => {
        this.usuarios = this.usuarios.filter((u) => u.id !== usuario.id);
        this.guardandoId = null;
        this.mensajeExito = `Usuario ${usuario.nombre} eliminado.`;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.guardandoId = null;
        this.mensajeError = err?.error?.error || err?.error?.detail || "No se pudo eliminar el usuario.";
        this.cdr.markForCheck();
      }
    });
  }
  esUsuarioActual(usuario) {
    const actual = this.authService.getUsuarioActual();
    return Boolean(actual?.id && usuario.id && actual.id === usuario.id);
  }
  static \u0275fac = function UsuariosAdminComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UsuariosAdminComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsuariosAdminComponent, selectors: [["app-usuarios-admin"]], decls: 17, vars: 7, consts: [[1, "container", "py-3", "py-md-4"], [1, "d-flex", "flex-wrap", "justify-content-between", "align-items-center", "gap-2", "mb-3"], [1, "h4", "mb-1"], [1, "text-muted", "small", "mb-0"], [1, "d-grid", "d-sm-block"], ["type", "button", 1, "btn", "btn-outline-secondary", "btn-sm", 3, "click", "disabled"], ["class", "alert alert-success alert-dismissible fade show", "role", "alert", 4, "ngIf"], ["class", "alert alert-danger alert-dismissible fade show", "role", "alert", 4, "ngIf"], ["class", "text-center py-4", 4, "ngIf"], ["class", "alert alert-info", 4, "ngIf"], ["class", "d-md-none d-flex flex-column gap-2", 4, "ngIf"], ["class", "d-none d-md-block table-responsive", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-success", "alert-dismissible", "fade", "show"], ["type", "button", "aria-label", "Cerrar", 1, "btn-close", 3, "click"], ["role", "alert", 1, "alert", "alert-danger", "alert-dismissible", "fade", "show"], [1, "text-center", "py-4"], ["role", "status", 1, "spinner-border", "spinner-border-sm", "me-2"], [1, "alert", "alert-info"], [1, "d-md-none", "d-flex", "flex-column", "gap-2"], ["class", "card shadow-sm", 4, "ngFor", "ngForOf"], [1, "card", "shadow-sm"], [1, "card-body", "p-3"], [1, "d-flex", "justify-content-between", "align-items-start", "gap-2", "mb-2"], [1, "min-w-0"], [1, "h6", "mb-0", "text-break", "fw-semibold"], ["class", "badge bg-secondary ms-1", 4, "ngIf"], [1, "text-muted", "small", "text-break"], [1, "badge", "bg-light", "text-dark", "border", "text-nowrap"], [1, "small", "text-muted", "mb-3", "text-break"], ["class", "mb-3", 4, "ngIf"], [1, "d-flex", "flex-column", "flex-sm-row", "gap-2"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", "flex-fill", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-outline-danger", "btn-sm", "flex-fill", 3, "click", "disabled"], [1, "badge", "bg-secondary", "ms-1"], [1, "mb-3"], [1, "form-label", "small", "fw-medium", "mb-1", 3, "for"], [1, "form-select", 3, "ngModelChange", "id", "ngModel", "disabled"], ["value", "cliente"], ["value", "admin"], [1, "d-none", "d-md-block", "table-responsive"], [1, "table", "table-striped", "table-hover", "align-middle", "mb-0"], [1, "table-light"], [1, "text-end"], [4, "ngFor", "ngForOf"], [1, "text-break"], [1, "text-break", "fw-medium"], ["class", "form-select form-select-sm w-auto d-inline-block", 3, "ngModel", "disabled", "ngModelChange", 4, "ngIf"], [1, "d-inline-flex", "flex-wrap", "gap-2", "justify-content-end"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-outline-danger", "btn-sm", 3, "click", "disabled"], [1, "form-select", "form-select-sm", "w-auto", "d-inline-block", 3, "ngModelChange", "ngModel", "disabled"]], template: function UsuariosAdminComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h2", 2);
      \u0275\u0275text(4, "Gesti\xF3n de usuarios");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, "Administra roles y cuentas registradas en SmartBooking Coworking.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 4)(8, "button", 5);
      \u0275\u0275listener("click", function UsuariosAdminComponent_Template_button_click_8_listener() {
        return ctx.cargarUsuarios();
      });
      \u0275\u0275text(9, " Actualizar lista ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(10, UsuariosAdminComponent_div_10_Template, 3, 1, "div", 6)(11, UsuariosAdminComponent_div_11_Template, 3, 1, "div", 7)(12, UsuariosAdminComponent_div_12_Template, 4, 0, "div", 8)(13, UsuariosAdminComponent_div_13_Template, 2, 0, "div", 9)(14, UsuariosAdminComponent_div_14_Template, 2, 1, "div", 10)(15, UsuariosAdminComponent_div_15_Template, 18, 1, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275text(16, "s");
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275property("disabled", ctx.cargando);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.mensajeExito);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.mensajeError);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.cargando);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.cargando && ctx.usuarios.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.cargando && ctx.usuarios.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.cargando && ctx.usuarios.length > 0);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, SelectControlValueAccessor, NgControlStatus, NgModel], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsuariosAdminComponent, [{
    type: Component,
    args: [{ selector: "app-usuarios-admin", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="container py-3 py-md-4">\r
  <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">\r
    <div>\r
      <h2 class="h4 mb-1">Gesti\xF3n de usuarios</h2>\r
      <p class="text-muted small mb-0">Administra roles y cuentas registradas en SmartBooking Coworking.</p>\r
    </div>\r
    <div class="d-grid d-sm-block">\r
      <button\r
        type="button"\r
        class="btn btn-outline-secondary btn-sm"\r
        (click)="cargarUsuarios()"\r
        [disabled]="cargando"\r
      >\r
        Actualizar lista\r
      </button>\r
    </div>\r
  </div>\r
\r
  <div *ngIf="mensajeExito" class="alert alert-success alert-dismissible fade show" role="alert">\r
    {{ mensajeExito }}\r
    <button type="button" class="btn-close" (click)="mensajeExito = ''" aria-label="Cerrar"></button>\r
  </div>\r
\r
  <div *ngIf="mensajeError" class="alert alert-danger alert-dismissible fade show" role="alert">\r
    {{ mensajeError }}\r
    <button type="button" class="btn-close" (click)="mensajeError = ''" aria-label="Cerrar"></button>\r
  </div>\r
\r
  <div *ngIf="cargando" class="text-center py-4">\r
    <div class="spinner-border spinner-border-sm me-2" role="status"></div>\r
    <span>Cargando usuarios...</span>\r
  </div>\r
\r
  <div *ngIf="!cargando && usuarios.length === 0" class="alert alert-info">\r
    No hay usuarios registrados para mostrar.\r
  </div>\r
\r
  <!-- Vista en tarjetas para m\xF3viles -->\r
  <div *ngIf="!cargando && usuarios.length > 0" class="d-md-none d-flex flex-column gap-2">\r
    <div *ngFor="let usuario of usuarios" class="card shadow-sm">\r
      <div class="card-body p-3">\r
        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">\r
          <div class="min-w-0">\r
            <h3 class="h6 mb-0 text-break fw-semibold">\r
              {{ usuario.nombre }}\r
              <span *ngIf="esUsuarioActual(usuario)" class="badge bg-secondary ms-1">T\xFA</span>\r
            </h3>\r
            <div class="text-muted small text-break">{{ usuario.email }}</div>\r
          </div>\r
          <span class="badge bg-light text-dark border text-nowrap">#{{ usuario.id }}</span>\r
        </div>\r
\r
        <div class="small text-muted mb-3 text-break">\r
          Tel\xE9fono: {{ usuario.telefono || '-' }}\r
        </div>\r
\r
        <div *ngIf="usuario.id !== undefined" class="mb-3">\r
          <label class="form-label small fw-medium mb-1" [for]="'rol-movil-' + usuario.id">Rol</label>\r
          <select\r
            [id]="'rol-movil-' + usuario.id"\r
            class="form-select"\r
            [(ngModel)]="rolesSeleccionados[usuario.id]"\r
            [disabled]="guardandoId === usuario.id || esUsuarioActual(usuario)"\r
          >\r
            <option value="cliente">cliente</option>\r
            <option value="admin">admin</option>\r
          </select>\r
        </div>\r
\r
        <div class="d-flex flex-column flex-sm-row gap-2">\r
          <button\r
            type="button"\r
            class="btn btn-primary btn-sm flex-fill"\r
            (click)="cambiarRol(usuario)"\r
            [disabled]="usuario.id === undefined || guardandoId === usuario.id || esUsuarioActual(usuario) || rolesSeleccionados[usuario.id] === usuario.rol"\r
          >\r
            Guardar rol\r
          </button>\r
          <button\r
            type="button"\r
            class="btn btn-outline-danger btn-sm flex-fill"\r
            (click)="eliminarUsuario(usuario)"\r
            [disabled]="usuario.id === undefined || guardandoId === usuario.id || esUsuarioActual(usuario)"\r
          >\r
            Eliminar\r
          </button>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Vista en tabla para escritorio -->\r
  <div *ngIf="!cargando && usuarios.length > 0" class="d-none d-md-block table-responsive">\r
    <table class="table table-striped table-hover align-middle mb-0">\r
      <thead class="table-light">\r
        <tr>\r
          <th>ID</th>\r
          <th>Nombre</th>\r
          <th>Correo</th>\r
          <th>Tel\xE9fono</th>\r
          <th>Rol</th>\r
          <th class="text-end">Acciones</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        <tr *ngFor="let usuario of usuarios">\r
          <td class="text-break">{{ usuario.id }}</td>\r
          <td class="text-break fw-medium">\r
            {{ usuario.nombre }}\r
            <span *ngIf="esUsuarioActual(usuario)" class="badge bg-secondary ms-1">T\xFA</span>\r
          </td>\r
          <td class="text-break">{{ usuario.email }}</td>\r
          <td class="text-break">{{ usuario.telefono || '-' }}</td>\r
          <td>\r
            <select\r
              *ngIf="usuario.id !== undefined"\r
              class="form-select form-select-sm w-auto d-inline-block"\r
              [(ngModel)]="rolesSeleccionados[usuario.id]"\r
              [disabled]="guardandoId === usuario.id || esUsuarioActual(usuario)"\r
            >\r
              <option value="cliente">cliente</option>\r
              <option value="admin">admin</option>\r
            </select>\r
          </td>\r
          <td class="text-end">\r
            <div class="d-inline-flex flex-wrap gap-2 justify-content-end">\r
              <button\r
                type="button"\r
                class="btn btn-primary btn-sm"\r
                (click)="cambiarRol(usuario)"\r
                [disabled]="usuario.id === undefined || guardandoId === usuario.id || esUsuarioActual(usuario) || rolesSeleccionados[usuario.id] === usuario.rol"\r
              >\r
                Guardar rol\r
              </button>\r
              <button\r
                type="button"\r
                class="btn btn-outline-danger btn-sm"\r
                (click)="eliminarUsuario(usuario)"\r
                [disabled]="usuario.id === undefined || guardandoId === usuario.id || esUsuarioActual(usuario)"\r
              >\r
                Eliminar\r
              </button>\r
            </div>\r
          </td>\r
        </tr>\r
      </tbody>\r
    </table>\r
  </div>\r
</div>s` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsuariosAdminComponent, { className: "UsuariosAdminComponent", filePath: "src/app/components/usuarios-admin/usuarios-admin.ts", lineNumber: 13 });
})();
export {
  UsuariosAdminComponent
};
//# sourceMappingURL=chunk-CZH5IXHR.js.map
