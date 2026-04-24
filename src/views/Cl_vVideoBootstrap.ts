import { I_vVideo } from "../interfaces/I_vVideo.js";
declare var bootstrap: any;

export default class Cl_vVideoBootstrap implements I_vVideo {
  inPuntoDeImpacto: HTMLInputElement;
  inTitulo: HTMLInputElement;
  inNumeroVisitas: HTMLInputElement;
  inTipoDeContenido: HTMLInputElement;
  inContenidoMayorPuntosImpacto: HTMLInputElement;
  inDuracionVideo: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;
  private modal: any;

  constructor() {
    this.vista = document.getElementById("video") as HTMLElement;
    this.inPuntoDeImpacto = document.getElementById(
      "video_inPuntoDeImpacto",
    ) as HTMLInputElement;
    this.inTitulo = document.getElementById(
      "video_inTitulo",
    ) as HTMLInputElement;
    this.inNumeroVisitas = document.getElementById(
      "video_inNumeroVisitas",
    ) as HTMLInputElement;
    this.inTipoDeContenido = document.getElementById(
      "video_inTipoDeContenido",
    ) as HTMLInputElement;
    this.inContenidoMayorPuntosImpacto = document.getElementById(
      "video_inContenidoMayorPuntosImpacto",
    ) as HTMLInputElement;
    this.inDuracionVideo = document.getElementById(
      "video_inDuracionVideo",
    ) as HTMLInputElement;
    this.btCancelar = document.getElementById(
      "video_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "video_btAceptar",
    ) as HTMLButtonElement;
    const elementoModal = document.getElementById("video");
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

  get duracionVideo(): number {
    return this.inDuracionVideo ? +this.inDuracionVideo.value : 0;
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
