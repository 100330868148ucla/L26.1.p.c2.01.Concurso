import Cl_mCuenta from "./Cl_mCuenta.js";

export default class Cl_mImagen extends Cl_mCuenta {
  private _puntoDeImpactoImagen: number = 0;
  private _vecesCompartidas: number = 0;

  constructor(props: {
    puntoDeImpacto: number;
    titulo: string;
    numeroVisitas: number;
    tipoDeContenido: string;
    contenidoMayorPuntosImpacto: string;
    vecesCompartidas: number;
  }) {
    super({
      puntoDeImpacto: props.puntoDeImpacto,
      titulo: props.titulo,
      numeroVisitas: props.numeroVisitas,
      tipoDeContenido: props.tipoDeContenido,
      contenidoMayorPuntosImpacto: props.contenidoMayorPuntosImpacto,
    });
    this.vecesCompartidas = props.vecesCompartidas;
  }

  get vecesCompartidas(): number {
    return this._vecesCompartidas;
  }
  set vecesCompartidas(value: number) {
    this._vecesCompartidas = value;
  }

  calcularPuntosImpactoImagen(): void {
    this._puntoDeImpactoImagen = this.numeroVisitas + 8 * this.vecesCompartidas;
  }
}
