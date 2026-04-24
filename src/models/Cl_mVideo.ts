import Cl_mCuenta from "./Cl_mCuenta.js";

export default class Cl_mVideo extends Cl_mCuenta {
  private _puntoDeImpactoVideo: number = 0;
  private _duracionVideo: number = 0;

  constructor(props: {
    puntoDeImpacto: number;
    titulo: string;
    numeroVisitas: number;
    tipoDeContenido: string;
    contenidoMayorPuntosImpacto: string;
    duracionVideo: number;
  }) {
    super({
      puntoDeImpacto: props.puntoDeImpacto,
      titulo: props.titulo,
      numeroVisitas: props.numeroVisitas,
      tipoDeContenido: props.tipoDeContenido,
      contenidoMayorPuntosImpacto: props.contenidoMayorPuntosImpacto,
    });
    this.duracionVideo = props.duracionVideo;
  }

  get duracionVideo(): number {
    return this._duracionVideo;
  }
  set duracionVideo(value: number) {
    this._duracionVideo = value;
  }

  calcularPuntosImpactoVideo(): void {
    this._puntoDeImpactoVideo = this.numeroVisitas + 0.1 * this.duracionVideo;
  }
}
