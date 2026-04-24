import { I_vCuenta } from "../interfaces/I_vCuenta.js";
import Cl_mCuenta from "../models/Cl_mCuenta.js";

export default class Cl_cCuenta {
  private vista: I_vCuenta;
  private callback!: (cuenta: Cl_mCuenta | null) => void;

  constructor(vista: I_vCuenta) {
    this.vista = vista;
    // El controlador se suscribe a los eventos de la interfaz
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }

  // Método para que el llamador llame a este controlador
  solicitarCuenta(callback: (cuenta: Cl_mCuenta | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btCancelarOnClick() {
    this.callback(null);
    this.vista.ocultar();
  }

  private btAceptarOnClick() {
    this.callback(
      new Cl_mCuenta({
        puntoDeImpacto: this.vista.puntoDeImpacto,
        titulo: this.vista.titulo,
        numeroVisitas: this.vista.numeroVisitas,
        tipoDeContenido: this.vista.tipoDeContenido,
        contenidoMayorPuntosImpacto: this.vista.contenidoMayorPuntosImpacto,
      }),
    );
    this.vista.ocultar();
  }
}
