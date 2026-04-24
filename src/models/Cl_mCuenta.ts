export default class Cl_mCuenta {
  private _puntoDeImpacto: number = 0;
  private _titulo: string = "";
  private _numeroVisitas: number = 0;
  private _tipoDeContenido: string = "";
  private _contenidoMayorPuntosImpacto: string = "";
  constructor({
    puntoDeImpacto,
    titulo,
    numeroVisitas,
    tipoDeContenido,
    contenidoMayorPuntosImpacto,
  }: {
    puntoDeImpacto: number;
    titulo: string;
    numeroVisitas: number;
    tipoDeContenido: string;
    contenidoMayorPuntosImpacto: string;
  }) {
    this._puntoDeImpacto = puntoDeImpacto;
    this._titulo = titulo;
    this._numeroVisitas = numeroVisitas;
    this._tipoDeContenido = tipoDeContenido;
    this._contenidoMayorPuntosImpacto = contenidoMayorPuntosImpacto;
  }
  get puntoDeImpacto(): number {
    return this._puntoDeImpacto;
  }
  set puntoDeImpacto(value: number) {
    this._puntoDeImpacto = value;
  }

  get titulo(): string {
    return this._titulo;
  }
  set titulo(value: string) {
    this._titulo = value;
  }
  get numeroVisitas(): number {
    return this._numeroVisitas;
  }
  set numeroVisitas(value: number) {
    this._numeroVisitas = value;
  }
  get tipoDeContenido(): string {
    return this._tipoDeContenido;
  }
  set tipoDeContenido(value: string) {
    this._tipoDeContenido = value;
  }

  static calcularContenidoMayorPuntosImpacto(cuentas: Cl_mCuenta[]): string {
    if (cuentas.length === 0) return "";

    let mayorCuenta = cuentas[0];
    for (const cuenta of cuentas) {
      if (cuenta.puntoDeImpacto > mayorCuenta.puntoDeImpacto) {
        mayorCuenta = cuenta;
      }
    }
    return mayorCuenta.titulo;
  }
}
