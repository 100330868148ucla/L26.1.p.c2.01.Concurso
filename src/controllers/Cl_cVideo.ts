import { I_vVideo } from "../interfaces/I_vVideo.js";
import Cl_mVideo from "../models/Cl_mVideo.js";

export default class Cl_cVideo {
  private vista: I_vVideo;
  private callback!: (video: Cl_mVideo | null) => void;

  constructor(vista: I_vVideo) {
    this.vista = vista;
    // El controlador se suscribe a los eventos de la interfaz
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }

  // Método para que el llamador llame a este controlador
  solicitarVideo(callback: (video: Cl_mVideo | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btCancelarOnClick() {
    this.callback(null);
    this.vista.ocultar();
  }

  private btAceptarOnClick() {
    this.callback(
      new Cl_mVideo({
        puntoDeImpacto: this.vista.puntoDeImpacto,
        titulo: this.vista.titulo,
        numeroVisitas: this.vista.numeroVisitas,
        tipoDeContenido: this.vista.tipoDeContenido,
        contenidoMayorPuntosImpacto: this.vista.contenidoMayorPuntosImpacto,
        duracionVideo: this.vista.duracionVideo,
      }),
    );
    this.vista.ocultar();
  }
}
