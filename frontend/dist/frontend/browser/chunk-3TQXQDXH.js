import {
  ApiService,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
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
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-B472F5J3.js";

// src/app/components/reservas/reservas.ts
function ReservasComponent_option_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cliente_r1 = ctx.$implicit;
    \u0275\u0275property("ngValue", cliente_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", cliente_r1.nombre, " \u2014 ", cliente_r1.email, " ");
  }
}
function ReservasComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1, " Selecciona un cliente registrado. ");
    \u0275\u0275elementEnd();
  }
}
function ReservasComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275text(1, " No hay clientes registrados para seleccionar. ");
    \u0275\u0275elementEnd();
  }
}
function ReservasComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1, " Selecciona la fecha de la reserva. ");
    \u0275\u0275elementEnd();
  }
}
function ReservasComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1, " Indica la hora de ingreso. ");
    \u0275\u0275elementEnd();
  }
}
function ReservasComponent_div_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1, " Indica la hora de egreso. ");
    \u0275\u0275elementEnd();
  }
}
function ReservasComponent_div_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "label", 55);
    \u0275\u0275text(2, "Estado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 56)(4, "option", 57);
    \u0275\u0275text(5, "Confirmada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "option", 58);
    \u0275\u0275text(7, "Cancelada");
    \u0275\u0275elementEnd()()();
  }
}
function ReservasComponent_button_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function ReservasComponent_button_37_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelarEdicion());
    });
    \u0275\u0275text(1, " Cancelar edici\xF3n ");
    \u0275\u0275elementEnd();
  }
}
function ReservasComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 61);
    \u0275\u0275listener("click", function ReservasComponent_div_38_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.alertaHorarioOcupado = "");
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.alertaHorarioOcupado);
  }
}
function ReservasComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.mensajeExito, " ");
  }
}
function ReservasComponent_div_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.mensajeError, " ");
  }
}
function ReservasComponent_option_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 64);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r5 = ctx.$implicit;
    \u0275\u0275property("value", m_r5.valor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r5.nombre);
  }
}
function ReservasComponent_ng_container_72_tr_16_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 77);
    \u0275\u0275listener("click", function ReservasComponent_ng_container_72_tr_16_button_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const r_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.cancelarReserva(r_r8));
    });
    \u0275\u0275text(1, " Cancelar ");
    \u0275\u0275elementEnd();
  }
}
function ReservasComponent_ng_container_72_tr_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "slice");
    \u0275\u0275pipe(9, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td")(11, "span", 72);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td", 73);
    \u0275\u0275template(14, ReservasComponent_ng_container_72_tr_16_button_14_Template, 2, 0, "button", 74);
    \u0275\u0275elementStart(15, "button", 75);
    \u0275\u0275listener("click", function ReservasComponent_ng_container_72_tr_16_Template_button_click_15_listener() {
      const r_r8 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.editarReserva(r_r8));
    });
    \u0275\u0275text(16, " Editar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 76);
    \u0275\u0275listener("click", function ReservasComponent_ng_container_72_tr_16_Template_button_click_17_listener() {
      const r_r8 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.eliminarReserva(r_r8.id));
    });
    \u0275\u0275text(18, " Eliminar ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r8.usuario_nombre || "Cliente");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r8.fecha);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind3(8, 7, r_r8.hora_inicio, 0, 5), " - ", \u0275\u0275pipeBind3(9, 11, r_r8.hora_fin, 0, 5));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", r_r8.estado === "Cancelada" ? "bg-danger" : "bg-success");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r8.estado, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", r_r8.estado !== "Cancelada");
  }
}
function ReservasComponent_ng_container_72_div_18_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 87);
    \u0275\u0275listener("click", function ReservasComponent_ng_container_72_div_18_button_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const r_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.cancelarReserva(r_r11));
    });
    \u0275\u0275text(1, " Cancelar ");
    \u0275\u0275elementEnd();
  }
}
function ReservasComponent_ng_container_72_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 78)(1, "div", 79)(2, "strong", 80);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 72);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 81)(7, "div")(8, "strong");
    \u0275\u0275text(9, "Fecha:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div")(12, "strong");
    \u0275\u0275text(13, "Horario:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "slice");
    \u0275\u0275pipe(16, "slice");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 82);
    \u0275\u0275template(18, ReservasComponent_ng_container_72_div_18_button_18_Template, 2, 0, "button", 83);
    \u0275\u0275elementStart(19, "div", 84)(20, "button", 85);
    \u0275\u0275listener("click", function ReservasComponent_ng_container_72_div_18_Template_button_click_20_listener() {
      const r_r11 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.editarReserva(r_r11));
    });
    \u0275\u0275text(21, " Editar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 86);
    \u0275\u0275listener("click", function ReservasComponent_ng_container_72_div_18_Template_button_click_22_listener() {
      const r_r11 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.eliminarReserva(r_r11.id));
    });
    \u0275\u0275text(23, " Eliminar ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const r_r11 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r11.usuario_nombre || "Cliente");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", r_r11.estado === "Cancelada" ? "bg-danger" : "bg-success");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r11.estado, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", r_r11.fecha);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind3(15, 7, r_r11.hora_inicio, 0, 5), " - ", \u0275\u0275pipeBind3(16, 11, r_r11.hora_fin, 0, 5));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", r_r11.estado !== "Cancelada");
  }
}
function ReservasComponent_ng_container_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 65)(2, "table", 66)(3, "thead", 67)(4, "tr")(5, "th");
    \u0275\u0275text(6, "Cliente");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Fecha");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Ingreso - Egreso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Estado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 68);
    \u0275\u0275text(14, "Acciones");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275template(16, ReservasComponent_ng_container_72_tr_16_Template, 19, 15, "tr", 69);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 70);
    \u0275\u0275template(18, ReservasComponent_ng_container_72_div_18_Template, 24, 15, "div", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(16);
    \u0275\u0275property("ngForOf", ctx_r2.reservasFiltradas);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.reservasFiltradas);
  }
}
function ReservasComponent_ng_template_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 88);
    \u0275\u0275text(1, "No hay reservas que coincidan con los filtros seleccionados.");
    \u0275\u0275elementEnd();
  }
}
var ReservasComponent = class _ReservasComponent {
  fb;
  apiService;
  cdr;
  reservas = [];
  reservasFiltradas = [];
  clientes = [];
  reservaForm;
  filtroForm;
  editandoId = null;
  mensajeExito = "";
  mensajeError = "";
  alertaHorarioOcupado = "";
  enviando = false;
  meses = [
    { valor: 1, nombre: "Enero" },
    { valor: 2, nombre: "Febrero" },
    { valor: 3, nombre: "Marzo" },
    { valor: 4, nombre: "Abril" },
    { valor: 5, nombre: "Mayo" },
    { valor: 6, nombre: "Junio" },
    { valor: 7, nombre: "Julio" },
    { valor: 8, nombre: "Agosto" },
    { valor: 9, nombre: "Septiembre" },
    { valor: 10, nombre: "Octubre" },
    { valor: 11, nombre: "Noviembre" },
    { valor: 12, nombre: "Diciembre" }
  ];
  constructor(fb, apiService, cdr) {
    this.fb = fb;
    this.apiService = apiService;
    this.cdr = cdr;
    this.reservaForm = this.fb.group({
      usuario: ["", [Validators.required]],
      fecha: ["", [Validators.required]],
      hora_inicio: ["", [Validators.required]],
      hora_fin: ["", [Validators.required]],
      estado: ["Confirmada"]
    });
    this.filtroForm = this.fb.group({
      hora: [""],
      dia: [""],
      mes: [""],
      anio: [""]
    });
    this.reservaForm.get("fecha")?.valueChanges.subscribe(() => this.alertaHorarioOcupado = "");
    this.reservaForm.get("hora_inicio")?.valueChanges.subscribe(() => this.alertaHorarioOcupado = "");
    this.reservaForm.get("hora_fin")?.valueChanges.subscribe(() => this.alertaHorarioOcupado = "");
    this.filtroForm.valueChanges.subscribe(() => this.aplicarFiltros());
  }
  ngOnInit() {
    this.cargarReservas();
    this.cargarClientes();
  }
  cargarReservas() {
    this.apiService.getReservas().subscribe({
      next: (data) => {
        this.reservas = data;
        this.aplicarFiltros();
        this.cdr.markForCheck();
      },
      error: () => {
        this.mensajeError = "No se pudieron cargar las reservas.";
        this.cdr.markForCheck();
      }
    });
  }
  cargarClientes() {
    this.apiService.getUsuarios().subscribe({
      next: (usuarios) => {
        this.clientes = usuarios.filter((usuario) => usuario.rol === "cliente" && usuario.id !== void 0);
        this.cdr.markForCheck();
      },
      error: () => {
        this.mensajeError = "No se pudieron cargar los clientes.";
        this.cdr.markForCheck();
      }
    });
  }
  aplicarFiltros() {
    const { hora, dia, mes, anio } = this.filtroForm.value;
    const horaFiltro = hora ? this.normalizarHora(hora) : "";
    const diaNum = dia !== "" && dia !== null ? Number(dia) : null;
    const mesNum = mes !== "" && mes !== null ? Number(mes) : null;
    const anioNum = anio !== "" && anio !== null && String(anio).trim() !== "" ? Number(anio) : null;
    this.reservasFiltradas = this.reservas.filter((r) => {
      const partesFecha = (r.fecha || "").split("-");
      const rAnio = partesFecha[0] ? Number(partesFecha[0]) : null;
      const rMes = partesFecha[1] ? Number(partesFecha[1]) : null;
      const rDia = partesFecha[2] ? Number(partesFecha[2]) : null;
      if (anioNum !== null && rAnio !== anioNum) {
        return false;
      }
      if (mesNum !== null && rMes !== mesNum) {
        return false;
      }
      if (diaNum !== null && rDia !== diaNum) {
        return false;
      }
      if (horaFiltro) {
        const inicio = this.normalizarHora(r.hora_inicio);
        const fin = this.normalizarHora(r.hora_fin);
        if (!(horaFiltro >= inicio && horaFiltro < fin)) {
          return false;
        }
      }
      return true;
    });
  }
  limpiarFiltros() {
    this.filtroForm.reset({
      hora: "",
      dia: "",
      mes: "",
      anio: ""
    });
  }
  haySuperposicionLocal(fecha, horaInicio, horaFin, estado) {
    if (!fecha || !horaInicio || !horaFin || estado === "Cancelada") {
      return false;
    }
    return this.reservas.some((r) => {
      if (r.estado === "Cancelada" || r.fecha !== fecha)
        return false;
      if (this.editandoId !== null && r.id === this.editandoId)
        return false;
      const inicioExistente = this.normalizarHora(r.hora_inicio);
      const finExistente = this.normalizarHora(r.hora_fin);
      return horaInicio < finExistente && horaFin > inicioExistente;
    });
  }
  guardarReserva() {
    this.mensajeExito = "";
    this.mensajeError = "";
    this.alertaHorarioOcupado = "";
    if (this.reservaForm.invalid) {
      this.reservaForm.markAllAsTouched();
      this.mensajeError = "Selecciona un cliente y completa la fecha y las horas de ingreso y egreso.";
      return;
    }
    const raw = this.reservaForm.value;
    const clienteId = Number(raw.usuario);
    if (!Number.isInteger(clienteId) || clienteId <= 0) {
      this.mensajeError = "Selecciona un cliente registrado.";
      return;
    }
    const payload = {
      usuario: clienteId,
      fecha: raw.fecha,
      hora_inicio: this.normalizarHora(raw.hora_inicio),
      hora_fin: this.normalizarHora(raw.hora_fin),
      estado: raw.estado || "Confirmada"
    };
    if (payload.hora_fin <= payload.hora_inicio) {
      this.mensajeError = "La hora de egreso debe ser posterior a la hora de ingreso.";
      return;
    }
    if (this.haySuperposicionLocal(payload.fecha, payload.hora_inicio, payload.hora_fin, payload.estado)) {
      this.alertaHorarioOcupado = "Esta fecha y este horario ya est\xE1n reservados.";
      return;
    }
    this.enviando = true;
    if (this.editandoId !== null) {
      this.apiService.updateReserva(this.editandoId, payload).subscribe({
        next: () => {
          this.mensajeExito = "Reserva actualizada correctamente.";
          this.cancelarEdicion();
          this.cargarReservas();
          this.enviando = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          const msg = this.extraerErrorApi(err, "No se pudo actualizar la reserva.");
          if (msg.includes("ya est\xE1n reservados")) {
            this.alertaHorarioOcupado = "Esta fecha y este horario ya est\xE1n reservados.";
          } else {
            this.mensajeError = msg;
          }
          this.enviando = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.apiService.createReserva(payload).subscribe({
        next: () => {
          this.mensajeExito = "Reserva registrada con \xE9xito.";
          this.resetFormulario();
          this.cargarReservas();
          this.enviando = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          const msg = this.extraerErrorApi(err, "No se pudo registrar la reserva.");
          if (msg.includes("ya est\xE1n reservados")) {
            this.alertaHorarioOcupado = "Esta fecha y este horario ya est\xE1n reservados.";
          } else {
            this.mensajeError = msg;
          }
          this.enviando = false;
          this.cdr.markForCheck();
        }
      });
    }
  }
  cancelarReserva(reserva) {
    if (!reserva.id)
      return;
    this.mensajeExito = "";
    this.mensajeError = "";
    this.alertaHorarioOcupado = "";
    this.apiService.updateReserva(reserva.id, { estado: "Cancelada" }).subscribe({
      next: () => {
        this.mensajeExito = `Reserva de ${reserva.usuario_nombre || "cliente"} cancelada.`;
        this.cargarReservas();
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.mensajeError = this.extraerErrorApi(err, "No se pudo cancelar la reserva.");
        this.cdr.markForCheck();
      }
    });
  }
  editarReserva(reserva) {
    this.mensajeExito = "";
    this.mensajeError = "";
    this.alertaHorarioOcupado = "";
    this.editandoId = reserva.id ?? null;
    this.reservaForm.patchValue({
      usuario: reserva.usuario ?? "",
      fecha: reserva.fecha,
      hora_inicio: reserva.hora_inicio.slice(0, 5),
      hora_fin: reserva.hora_fin.slice(0, 5),
      estado: reserva.estado
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  eliminarReserva(id) {
    if (!id)
      return;
    this.mensajeExito = "";
    this.mensajeError = "";
    this.alertaHorarioOcupado = "";
    this.apiService.deleteReserva(id).subscribe({
      next: () => {
        this.mensajeExito = "Reserva eliminada de la base de datos.";
        if (this.editandoId === id) {
          this.cancelarEdicion();
        }
        this.cargarReservas();
        this.cdr.markForCheck();
      },
      error: () => {
        this.mensajeError = "No se pudo eliminar la reserva.";
        this.cdr.markForCheck();
      }
    });
  }
  cancelarEdicion() {
    this.editandoId = null;
    this.alertaHorarioOcupado = "";
    this.resetFormulario();
  }
  resetFormulario() {
    this.reservaForm.reset({
      usuario: "",
      fecha: "",
      hora_inicio: "",
      hora_fin: "",
      estado: "Confirmada"
    });
  }
  normalizarHora(hora) {
    if (!hora)
      return "";
    return hora.length === 5 ? `${hora}:00` : hora;
  }
  extraerErrorApi(err, fallback) {
    if (err?.status === 0 || err?.error instanceof ProgressEvent) {
      return "No se pudo conectar con el servidor.";
    }
    if (!err?.error || typeof err.error !== "object" && typeof err.error !== "string") {
      return fallback;
    }
    if (typeof err.error === "string")
      return err.error;
    if (err.error.error)
      return String(err.error.error);
    if (err.error.non_field_errors?.length)
      return err.error.non_field_errors[0];
    const firstKey = Object.keys(err.error)[0];
    if (firstKey) {
      const val = err.error[firstKey];
      return Array.isArray(val) ? val[0] : String(val);
    }
    return fallback;
  }
  static \u0275fac = function ReservasComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReservasComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReservasComponent, selectors: [["app-reservas"]], decls: 75, vars: 21, consts: [["sinReservas", ""], [1, "container", "my-3", "my-md-4"], [1, "card", "shadow-sm", "mb-4"], [1, "card-header", "bg-dark", "text-white", "d-flex", "flex-wrap", "justify-content-between", "align-items-center", "gap-2"], [1, "h5", "mb-0"], [1, "badge", "bg-secondary"], [1, "card-body", "p-3", "p-md-4"], ["novalidate", "", 1, "row", "g-3", 3, "ngSubmit", "formGroup"], [1, "col-12", "col-md-6"], ["for", "usuario", 1, "form-label"], ["id", "usuario", "formControlName", "usuario", 1, "form-select"], ["value", ""], [3, "ngValue", 4, "ngFor", "ngForOf"], ["class", "text-danger small mt-1", 4, "ngIf"], ["class", "form-text", 4, "ngIf"], ["for", "fecha", 1, "form-label"], ["id", "fecha", "type", "date", "formControlName", "fecha", 1, "form-control"], [1, "col-12", "col-sm-6"], ["for", "hora_inicio", 1, "form-label"], ["id", "hora_inicio", "type", "time", "formControlName", "hora_inicio", 1, "form-control"], ["for", "hora_fin", 1, "form-label"], ["id", "hora_fin", "type", "time", "formControlName", "hora_fin", 1, "form-control"], ["class", "col-12 col-md-6", 4, "ngIf"], [1, "col-12", "d-flex", "flex-wrap", "gap-2", "pt-2"], ["type", "submit", 1, "btn", "btn-primary", "flex-fill", "flex-sm-grow-0", 3, "disabled"], ["type", "button", "class", "btn btn-outline-secondary flex-fill flex-sm-grow-0", 3, "click", 4, "ngIf"], ["role", "alert", "class", "alert alert-warning border-warning d-flex justify-content-between align-items-center gap-2 mt-3 mb-0 fw-semibold", 4, "ngIf"], ["class", "alert alert-success mt-3 mb-0", 4, "ngIf"], ["class", "alert alert-danger mt-3 mb-0", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-header", "bg-light", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-2"], [1, "h6", "mb-0"], [1, "badge", "bg-dark"], [1, "card-body", "p-2", "p-sm-3", "border-bottom", "bg-body-tertiary"], [1, "row", "g-2", "align-items-end", 3, "formGroup"], [1, "col-12", "col-sm-6", "col-md-2"], ["for", "filtroHora", 1, "form-label", "small", "mb-1"], ["id", "filtroHora", "type", "time", "formControlName", "hora", 1, "form-control", "form-control-sm"], [1, "col-12", "col-sm-6", "col-md-3"], ["for", "filtroMes", 1, "form-label", "small", "mb-1"], ["id", "filtroMes", "formControlName", "mes", 1, "form-select", "form-select-sm"], [3, "value", 4, "ngFor", "ngForOf"], [1, "col-6", "col-md-2"], ["for", "filtroDia", 1, "form-label", "small", "mb-1"], ["id", "filtroDia", "type", "number", "min", "1", "max", "31", "formControlName", "dia", "placeholder", "1 - 31", 1, "form-control", "form-control-sm"], [1, "col-6", "col-md-3"], ["for", "filtroAnio", 1, "form-label", "small", "mb-1"], ["id", "filtroAnio", "type", "number", "min", "2000", "max", "2100", "formControlName", "anio", "placeholder", "Ej.: 2026", 1, "form-control", "form-control-sm"], [1, "col-12", "col-md-2", "d-grid"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-secondary", 3, "click"], [1, "card-body", "p-0"], [4, "ngIf", "ngIfElse"], [3, "ngValue"], [1, "text-danger", "small", "mt-1"], [1, "form-text"], ["for", "estado", 1, "form-label"], ["id", "estado", "formControlName", "estado", 1, "form-select"], ["value", "Confirmada"], ["value", "Cancelada"], ["type", "button", 1, "btn", "btn-outline-secondary", "flex-fill", "flex-sm-grow-0", 3, "click"], ["role", "alert", 1, "alert", "alert-warning", "border-warning", "d-flex", "justify-content-between", "align-items-center", "gap-2", "mt-3", "mb-0", "fw-semibold"], ["type", "button", "aria-label", "Cerrar", 1, "btn-close", 3, "click"], [1, "alert", "alert-success", "mt-3", "mb-0"], [1, "alert", "alert-danger", "mt-3", "mb-0"], [3, "value"], [1, "table-responsive", "d-none", "d-md-block"], [1, "table", "table-striped", "table-hover", "align-middle", "mb-0"], [1, "table-light"], [1, "text-end"], [4, "ngFor", "ngForOf"], [1, "d-md-none", "p-2", "p-sm-3", "d-flex", "flex-column", "gap-2"], ["class", "border rounded p-2 p-sm-3 bg-white", 4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], [1, "text-end", "text-nowrap"], ["type", "button", "class", "btn btn-sm btn-warning me-1", 3, "click", 4, "ngIf"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-primary", "me-1", 3, "click"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], ["type", "button", 1, "btn", "btn-sm", "btn-warning", "me-1", 3, "click"], [1, "border", "rounded", "p-2", "p-sm-3", "bg-white"], [1, "d-flex", "justify-content-between", "align-items-start", "gap-2", "mb-2"], [1, "text-break"], [1, "small", "text-muted", "mb-3"], [1, "d-grid", "gap-2"], ["type", "button", "class", "btn btn-sm btn-warning", 3, "click", 4, "ngIf"], [1, "d-flex", "gap-2"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-primary", "flex-fill", 3, "click"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", "flex-fill", 3, "click"], ["type", "button", 1, "btn", "btn-sm", "btn-warning", 3, "click"], [1, "text-muted", "p-3", "mb-0"]], template: function ReservasComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 1)(1, "div", 2)(2, "div", 3)(3, "h2", 4);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 5);
      \u0275\u0275text(6, "Sala \xDAnica");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 6)(8, "form", 7);
      \u0275\u0275listener("ngSubmit", function ReservasComponent_Template_form_ngSubmit_8_listener() {
        return ctx.guardarReserva();
      });
      \u0275\u0275elementStart(9, "div", 8)(10, "label", 9);
      \u0275\u0275text(11, "Cliente *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "select", 10)(13, "option", 11);
      \u0275\u0275text(14, "Selecciona un cliente");
      \u0275\u0275elementEnd();
      \u0275\u0275template(15, ReservasComponent_option_15_Template, 2, 3, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(16, ReservasComponent_div_16_Template, 2, 0, "div", 13)(17, ReservasComponent_div_17_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 8)(19, "label", 15);
      \u0275\u0275text(20, "Fecha *");
      \u0275\u0275elementEnd();
      \u0275\u0275element(21, "input", 16);
      \u0275\u0275template(22, ReservasComponent_div_22_Template, 2, 0, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "div", 17)(24, "label", 18);
      \u0275\u0275text(25, "Hora de ingreso *");
      \u0275\u0275elementEnd();
      \u0275\u0275element(26, "input", 19);
      \u0275\u0275template(27, ReservasComponent_div_27_Template, 2, 0, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 17)(29, "label", 20);
      \u0275\u0275text(30, "Hora de egreso *");
      \u0275\u0275elementEnd();
      \u0275\u0275element(31, "input", 21);
      \u0275\u0275template(32, ReservasComponent_div_32_Template, 2, 0, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275template(33, ReservasComponent_div_33_Template, 8, 0, "div", 22);
      \u0275\u0275elementStart(34, "div", 23)(35, "button", 24);
      \u0275\u0275text(36);
      \u0275\u0275elementEnd();
      \u0275\u0275template(37, ReservasComponent_button_37_Template, 2, 0, "button", 25);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(38, ReservasComponent_div_38_Template, 4, 1, "div", 26)(39, ReservasComponent_div_39_Template, 2, 1, "div", 27)(40, ReservasComponent_div_40_Template, 2, 1, "div", 28);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "div", 29)(42, "div", 30)(43, "h3", 31);
      \u0275\u0275text(44, "Lista de Reservas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "span", 32);
      \u0275\u0275text(46);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(47, "div", 33)(48, "form", 34)(49, "div", 35)(50, "label", 36);
      \u0275\u0275text(51, "Hora");
      \u0275\u0275elementEnd();
      \u0275\u0275element(52, "input", 37);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "div", 38)(54, "label", 39);
      \u0275\u0275text(55, "Mes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "select", 40)(57, "option", 11);
      \u0275\u0275text(58, "Todos los meses");
      \u0275\u0275elementEnd();
      \u0275\u0275template(59, ReservasComponent_option_59_Template, 2, 2, "option", 41);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(60, "div", 42)(61, "label", 43);
      \u0275\u0275text(62, "D\xEDa");
      \u0275\u0275elementEnd();
      \u0275\u0275element(63, "input", 44);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "div", 45)(65, "label", 46);
      \u0275\u0275text(66, "A\xF1o");
      \u0275\u0275elementEnd();
      \u0275\u0275element(67, "input", 47);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "div", 48)(69, "button", 49);
      \u0275\u0275listener("click", function ReservasComponent_Template_button_click_69_listener() {
        return ctx.limpiarFiltros();
      });
      \u0275\u0275text(70, " Limpiar ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(71, "div", 50);
      \u0275\u0275template(72, ReservasComponent_ng_container_72_Template, 19, 2, "ng-container", 51)(73, ReservasComponent_ng_template_73_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      let tmp_4_0;
      let tmp_6_0;
      let tmp_7_0;
      let tmp_8_0;
      const sinReservas_r12 = \u0275\u0275reference(74);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", ctx.editandoId !== null ? "Modificar Reserva #" + ctx.editandoId : "Reservar Espacio de Coworking", " ");
      \u0275\u0275advance(4);
      \u0275\u0275property("formGroup", ctx.reservaForm);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngForOf", ctx.clientes);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_4_0 = ctx.reservaForm.get("usuario")) == null ? null : tmp_4_0.touched) && ((tmp_4_0 = ctx.reservaForm.get("usuario")) == null ? null : tmp_4_0.invalid));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.clientes.length === 0);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ((tmp_6_0 = ctx.reservaForm.get("fecha")) == null ? null : tmp_6_0.touched) && ((tmp_6_0 = ctx.reservaForm.get("fecha")) == null ? null : tmp_6_0.invalid));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ((tmp_7_0 = ctx.reservaForm.get("hora_inicio")) == null ? null : tmp_7_0.touched) && ((tmp_7_0 = ctx.reservaForm.get("hora_inicio")) == null ? null : tmp_7_0.invalid));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ((tmp_8_0 = ctx.reservaForm.get("hora_fin")) == null ? null : tmp_8_0.touched) && ((tmp_8_0 = ctx.reservaForm.get("hora_fin")) == null ? null : tmp_8_0.invalid));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.editandoId !== null);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.enviando);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.editandoId !== null ? "Guardar Cambios" : "Reservar", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.editandoId !== null);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.alertaHorarioOcupado);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.mensajeExito);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.mensajeError);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate2("", ctx.reservasFiltradas.length, " de ", ctx.reservas.length);
      \u0275\u0275advance(2);
      \u0275\u0275property("formGroup", ctx.filtroForm);
      \u0275\u0275advance(11);
      \u0275\u0275property("ngForOf", ctx.meses);
      \u0275\u0275advance(13);
      \u0275\u0275property("ngIf", ctx.reservasFiltradas.length > 0)("ngIfElse", sinReservas_r12);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, MaxValidator, FormGroupDirective, FormControlName, SlicePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReservasComponent, [{
    type: Component,
    args: [{ selector: "app-reservas", standalone: true, imports: [CommonModule, ReactiveFormsModule], template: `<section class="container my-3 my-md-4">
  <div class="card shadow-sm mb-4">
    <div class="card-header bg-dark text-white d-flex flex-wrap justify-content-between align-items-center gap-2">
      <h2 class="h5 mb-0">
        {{ editandoId !== null ? 'Modificar Reserva #' + editandoId : 'Reservar Espacio de Coworking' }}
      </h2>
      <span class="badge bg-secondary">Sala \xDAnica</span>
    </div>

    <div class="card-body p-3 p-md-4">
      <form [formGroup]="reservaForm" (ngSubmit)="guardarReserva()" class="row g-3" novalidate>
        <div class="col-12 col-md-6">
  <label for="usuario" class="form-label">Cliente *</label>
  <select id="usuario" formControlName="usuario" class="form-select">
    <option value="">Selecciona un cliente</option>
    <option *ngFor="let cliente of clientes" [ngValue]="cliente.id">
      {{ cliente.nombre }} \u2014 {{ cliente.email }}
    </option>
  </select>
  <div
    *ngIf="reservaForm.get('usuario')?.touched && reservaForm.get('usuario')?.invalid"
    class="text-danger small mt-1"
  >
    Selecciona un cliente registrado.
  </div>
  <div *ngIf="clientes.length === 0" class="form-text">
    No hay clientes registrados para seleccionar.
  </div>
</div>

        <div class="col-12 col-md-6">
          <label for="fecha" class="form-label">Fecha *</label>
          <input id="fecha" type="date" formControlName="fecha" class="form-control" />
          <div
            *ngIf="reservaForm.get('fecha')?.touched && reservaForm.get('fecha')?.invalid"
            class="text-danger small mt-1"
          >
            Selecciona la fecha de la reserva.
          </div>
        </div>

        <div class="col-12 col-sm-6">
          <label for="hora_inicio" class="form-label">Hora de ingreso *</label>
          <input id="hora_inicio" type="time" formControlName="hora_inicio" class="form-control" />
          <div
            *ngIf="reservaForm.get('hora_inicio')?.touched && reservaForm.get('hora_inicio')?.invalid"
            class="text-danger small mt-1"
          >
            Indica la hora de ingreso.
          </div>
        </div>

        <div class="col-12 col-sm-6">
          <label for="hora_fin" class="form-label">Hora de egreso *</label>
          <input id="hora_fin" type="time" formControlName="hora_fin" class="form-control" />
          <div
            *ngIf="reservaForm.get('hora_fin')?.touched && reservaForm.get('hora_fin')?.invalid"
            class="text-danger small mt-1"
          >
            Indica la hora de egreso.
          </div>
        </div>
        
        <div class="col-12 col-md-6" *ngIf="editandoId !== null">
          <label for="estado" class="form-label">Estado</label>
          <select id="estado" formControlName="estado" class="form-select">
            <option value="Confirmada">Confirmada</option>
            <option value="Cancelada">Cancelada</option>
          </select>
        </div>

        <div class="col-12 d-flex flex-wrap gap-2 pt-2">
          <button type="submit" class="btn btn-primary flex-fill flex-sm-grow-0" [disabled]="enviando">
            {{ editandoId !== null ? 'Guardar Cambios' : 'Reservar' }}
          </button>
          <button
            *ngIf="editandoId !== null"
            type="button"
            class="btn btn-outline-secondary flex-fill flex-sm-grow-0"
            (click)="cancelarEdicion()"
          >
            Cancelar edici\xF3n
          </button>
        </div>
      </form>

      <div
        *ngIf="alertaHorarioOcupado"
        role="alert"
        class="alert alert-warning border-warning d-flex justify-content-between align-items-center gap-2 mt-3 mb-0 fw-semibold"
      >
        <span>{{ alertaHorarioOcupado }}</span>
        <button
          type="button"
          class="btn-close"
          aria-label="Cerrar"
          (click)="alertaHorarioOcupado = ''"
        ></button>
      </div>

      <div *ngIf="mensajeExito" class="alert alert-success mt-3 mb-0">
        {{ mensajeExito }}
      </div>
      <div *ngIf="mensajeError" class="alert alert-danger mt-3 mb-0">
        {{ mensajeError }}
      </div>
    </div>
  </div>

  <div class="card shadow-sm">
    <div class="card-header bg-light d-flex justify-content-between align-items-center flex-wrap gap-2">
      <h3 class="h6 mb-0">Lista de Reservas</h3>
      <span class="badge bg-dark">{{ reservasFiltradas.length }} de {{ reservas.length }}</span>
    </div>

<div class="card-body p-2 p-sm-3 border-bottom bg-body-tertiary">      
  <form [formGroup]="filtroForm" class="row g-2 align-items-end">
        <div class="col-12 col-sm-6 col-md-2">
          <label for="filtroHora" class="form-label small mb-1">Hora</label>
          <input id="filtroHora" type="time" formControlName="hora" class="form-control form-control-sm" />
        </div>

        <div class="col-12 col-sm-6 col-md-3">
          <label for="filtroMes" class="form-label small mb-1">Mes</label>
          <select id="filtroMes" formControlName="mes" class="form-select form-select-sm">
            <option value="">Todos los meses</option>
            <option *ngFor="let m of meses" [value]="m.valor">{{ m.nombre }}</option>
          </select>
        </div>

        <div class="col-6 col-md-2">
          <label for="filtroDia" class="form-label small mb-1">D\xEDa</label>
          <input
            id="filtroDia"
            type="number"
            min="1"
            max="31"
            formControlName="dia"
            placeholder="1 - 31"
            class="form-control form-control-sm"
          />
        </div>

        <div class="col-6 col-md-3">
          <label for="filtroAnio" class="form-label small mb-1">A\xF1o</label>
          <input
            id="filtroAnio"
            type="number"
            min="2000"
            max="2100"
            formControlName="anio"
            placeholder="Ej.: 2026"
            class="form-control form-control-sm"
          />
        </div>

        <div class="col-12 col-md-2 d-grid">
          <button type="button" class="btn btn-sm btn-outline-secondary" (click)="limpiarFiltros()">
            Limpiar
          </button>
        </div>
      </form>
    </div>

    <div class="card-body p-0">
     <ng-container *ngIf="reservasFiltradas.length > 0; else sinReservas">
        <!-- Vista escritorio / tablet -->
        <div class="table-responsive d-none d-md-block">
          <table class="table table-striped table-hover align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th>Cliente</th>
                <th>Fecha</th>
                <th>Ingreso - Egreso</th>
                <th>Estado</th>
                <th class="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let r of reservasFiltradas">
                <td><strong>{{ r.usuario_nombre || 'Cliente' }}</strong></td>
                <td>{{ r.fecha }}</td>
                <td>{{ r.hora_inicio | slice:0:5 }} - {{ r.hora_fin | slice:0:5 }}</td>
                <td>
                  <span class="badge" [ngClass]="r.estado === 'Cancelada' ? 'bg-danger' : 'bg-success'">
                    {{ r.estado }}
                  </span>
                </td>
                <td class="text-end text-nowrap">
                  <button
                    *ngIf="r.estado !== 'Cancelada'"
                    type="button"
                    class="btn btn-sm btn-warning me-1"
                    (click)="cancelarReserva(r)"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-primary me-1"
                    (click)="editarReserva(r)"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-danger"
                    (click)="eliminarReserva(r.id)"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

       <!-- Vista m\xF3vil (tarjetas apiladas sin scroll horizontal) -->
        <div class="d-md-none p-2 p-sm-3 d-flex flex-column gap-2">
          <div class="border rounded p-2 p-sm-3 bg-white" *ngFor="let r of reservasFiltradas">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
              <strong class="text-break">{{ r.usuario_nombre || 'Cliente' }}</strong>
              <span class="badge" [ngClass]="r.estado === 'Cancelada' ? 'bg-danger' : 'bg-success'">
                {{ r.estado }}
              </span>
            </div>
            <div class="small text-muted mb-3">
              <div><strong>Fecha:</strong> {{ r.fecha }}</div>
              <div><strong>Horario:</strong> {{ r.hora_inicio | slice:0:5 }} - {{ r.hora_fin | slice:0:5 }}</div>
            </div>
            <div class="d-grid gap-2">
              <button
                *ngIf="r.estado !== 'Cancelada'"
                type="button"
                class="btn btn-sm btn-warning"
                (click)="cancelarReserva(r)"
              >
                Cancelar
              </button>
              <div class="d-flex gap-2">
                <button
                  type="button"
                  class="btn btn-sm btn-outline-primary flex-fill"
                  (click)="editarReserva(r)"
                >
                  Editar
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-danger flex-fill"
                  (click)="eliminarReserva(r.id)"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      </ng-container>

      <ng-template #sinReservas>
        <p class="text-muted p-3 mb-0">No hay reservas que coincidan con los filtros seleccionados.</p>
      </ng-template>
    </div>
  </div>
</section>` }]
  }], () => [{ type: FormBuilder }, { type: ApiService }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReservasComponent, { className: "ReservasComponent", filePath: "src/app/components/reservas/reservas.ts", lineNumber: 13 });
})();
export {
  ReservasComponent
};
//# sourceMappingURL=chunk-3TQXQDXH.js.map
