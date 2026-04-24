import { I_vImagen } from "../interfaces/I_vImagen.js";
declare var bootstrap: any;

export default class Cl_vImagenBootstrap implements I_vImagen {
  inPuntoDeImpacto: HTMLInputElement;
  inTitulo: HTMLInputElement;
  inNumeroVisitas: HTMLInputElement;
  inTipoDeContenido: HTMLInputElement;
  inContenidoMayorPuntosImpacto: HTMLInputElement;
  inVecesCompartidas: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;
  private modal: any;

  constructor() {
    this.vista = document.getElementById("imagen") as HTMLElement;
    this.inPuntoDeImpacto = document.getElementById(
      "imagen_inPuntoDeImpacto",
    ) as HTMLInputElement;
    this.inTitulo = document.getElementById(
      "imagen_inTitulo",
    ) as HTMLInputElement;
    this.inNumeroVisitas = document.getElementById(
      "imagen_inNumeroVisitas",
    ) as HTMLInputElement;
    this.inTipoDeContenido = document.getElementById(
      "imagen_inTipoDeContenido",
    ) as HTMLInputElement;
    this.inContenidoMayorPuntosImpacto = document.getElementById(
      "imagen_inContenidoMayorPuntosImpacto",
    ) as HTMLInputElement;
    this.inVecesCompartidas = document.getElementById(
      "imagen_inVecesCompartidas",
    ) as HTMLInputElement;
    this.btCancelar = document.getElementById(
      "imagen_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "imagen_btAceptar",
    ) as HTMLButtonElement;
    const elementoModal = document.getElementById("imagen");
    this.modal = new bootstrap.Modal(elementoModal);
  }

  get puntoDeImpacto(): number {
    return this.inPuntoDeImpacto ? +this.inPuntoDeImpacto.value : 0;
  }

  get titulo(): string {
    return this.inTitulo.value.trim();
  }

  get numeroVisitas(): number {
    return this.inNumeroVisitas ? +this.inNumeroVisitas.value : 0;
  }

  get tipoDeContenido(): string {
    return this.inTipoDeContenido.value.trim();
  }

  get contenidoMayorPuntosImpacto(): string {
    return this.inContenidoMayorPuntosImpacto.value.trim();
  }

  get vecesCompartidas(): number {
    return this.inVecesCompartidas ? +this.inVecesCompartidas.value : 0;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  mostrar(): void {
    this.modal.show();
  }

  ocultar(): void {
    this.modal.hide();
  }
}
