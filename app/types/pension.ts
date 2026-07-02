export interface PensionInput {
  ingresoAlimentante: number;
  numeroHijos: number;
  valorUTM: number;
  gastosMensuales: number;
  ingresoProgenitorCustodio: number;
  discapacidad: boolean;
 colegioParticular: boolean;
 gastosExtraordinarios: boolean;
 otrosHijos: boolean;
 incumplimiento: boolean;
}
export interface PensionResult {
  minimoPorHijo: number;
  pisoMinimoTotal: number;
  techoMaximo: number;
  montoProporcional: number;
  pensionSugerida: number;
  pensionUTM: number;
  porcentajeAlimentante: number;
  porcentajeCustodio: number;
  observaciones: string[];
  riesgo: "bajo" | "medio" | "alto";
  informe: string;
  recomendaciones: string[];
}