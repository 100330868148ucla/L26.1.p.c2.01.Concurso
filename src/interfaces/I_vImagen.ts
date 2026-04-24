export interface I_vImagen {
  get puntoDeImpacto(): number;
  get titulo(): string;
  get numeroVisitas(): number;
  get tipoDeContenido(): string;
  get contenidoMayorPuntosImpacto(): string;
  get vecesCompartidas(): number;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
