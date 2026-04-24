export interface I_vCuenta {
  get puntoDeImpacto(): number;
  get titulo(): string;
  get numeroVisitas(): number;
  get tipoDeContenido(): string;
  get contenidoMayorPuntosImpacto(): string;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
