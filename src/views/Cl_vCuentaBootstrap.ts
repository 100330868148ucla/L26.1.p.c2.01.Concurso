import { I_vCuenta } from "../interfaces/I_vCuenta.js";
declare var bootstrap: any;

export default class Cl_vCuentaBootstrap implements I_vCuenta {
  inPuntoDeImpacto: HTMLInputElement;
  inTitulo: HTMLInputElement;
  inNumeroVisitas: HTMLInputElement;
  inTipoDeContenido: HTMLInputElement;
  inContenidoMayorPuntosImpacto: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;
  private modal: any;

  constructor() {
    this.vista = document.getElementById("cuenta") as HTMLElement;
    this.inPuntoDeImpacto = document.getElementById(
      "cuenta_inPuntoDeImpacto",
    ) as HTMLInputElement;
    this.inTitulo = document.getElementById(
      "cuenta_inTitulo",
    ) as HTMLInputElement;
    this.inNumeroVisitas = document.getElementById(
      "cuenta_inNumeroVisitas",
    ) as HTMLInputElement;
    this.inTipoDeContenido = document.getElementById(
      "cuenta_inTipoDeContenido",
    ) as HTMLInputElement;
    this.inContenidoMayorPuntosImpacto = document.getElementById(
      "cuenta_inContenidoMayorPuntosImpacto",
    ) as HTMLInputElement;
    this.btCancelar = document.getElementById(
      "cuenta_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "cuenta_btAceptar",
    ) as HTMLButtonElement;
    const elementoModal = document.getElementById("cuenta");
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
