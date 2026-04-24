import { I_vImagen } from "../interfaces/I_vImagen.js";
import Cl_mImagen from "../models/Cl_mImagen.js";

export default class Cl_cImagen {
  private vista: I_vImagen;
  private callback!: (imagen: Cl_mImagen | null) => void;

  constructor(vista: I_vImagen) {
    this.vista = vista;
    // El controlador se suscribe a los eventos de la interfaz
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }

  // Método para que el llamador llame a este controlador
  solicitarImagen(callback: (imagen: Cl_mImagen | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btCancelarOnClick() {
    this.callback(null);
    this.vista.ocultar();
  }

  private btAceptarOnClick() {
    this.callback(
      new Cl_mImagen({
        puntoDeImpacto: this.vista.puntoDeImpacto,
        titulo: this.vista.titulo,
        numeroVisitas: this.vista.numeroVisitas,
        tipoDeContenido: this.vista.tipoDeContenido,
        contenidoMayorPuntosImpacto: this.vista.contenidoMayorPuntosImpacto,
        vecesCompartidas: this.vista.vecesCompartidas,
      }),
    );
    this.vista.ocultar();
  }
}
