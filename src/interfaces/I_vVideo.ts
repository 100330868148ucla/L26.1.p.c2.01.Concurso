export interface I_vVideo {
  get puntoDeImpacto(): number;
  get titulo(): string;
  get numeroVisitas(): number;
  get tipoDeContenido(): string;
  get contenidoMayorPuntosImpacto(): string;
  get duracionVideo(): number;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
