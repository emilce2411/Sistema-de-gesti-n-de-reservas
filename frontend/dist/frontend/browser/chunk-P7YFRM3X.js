import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-B472F5J3.js";

// src/app/services/auth.ts
var AuthService = class _AuthService {
  storageKey = "smartbooking_usuario";
  tokenKey = "smartbooking_token";
  getUsuarioActual() {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw)
      return null;
    try {
      return JSON.parse(raw);
    } catch {
      localStorage.removeItem(this.storageKey);
      return null;
    }
  }
  setUsuarioActual(usuario) {
    localStorage.setItem(this.storageKey, JSON.stringify(usuario));
  }
  getToken() {
    return localStorage.getItem(this.tokenKey);
  }
  setToken(token) {
    localStorage.setItem(this.tokenKey, token);
  }
  cerrarSesion() {
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.tokenKey);
  }
  estaLogueado() {
    return this.getUsuarioActual() !== null && Boolean(this.getToken());
  }
  esAdmin() {
    return this.getUsuarioActual()?.rol === "admin";
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-P7YFRM3X.js.map
