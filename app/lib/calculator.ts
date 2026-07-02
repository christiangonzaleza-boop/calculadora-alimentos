import { PensionInput, PensionResult } from "../types/pension";

export function calcularPensionAlimentos(
  input: PensionInput
): PensionResult {
  const {
    ingresoAlimentante,
    numeroHijos,
    valorUTM,
    gastosMensuales,
    ingresoProgenitorCustodio,
    discapacidad,
    colegioParticular,
    gastosExtraordinarios,
    otrosHijos,
    incumplimiento,
  } = input;

  const observaciones: string[] = [];
  const recomendaciones: string[] = [];
  const IMM = 539000;

  const minimoPorHijo = numeroHijos === 1 ? IMM * 0.4 : IMM * 0.3;
  const pisoMinimoTotal = minimoPorHijo * numeroHijos;
  const techoMaximo = ingresoAlimentante * 0.5;

  let porcentajeAlimentante = 1;
  let porcentajeCustodio = 0;
  let montoProporcional = pisoMinimoTotal;

  if (gastosMensuales > 0 && ingresoProgenitorCustodio > 0) {
    const ingresoTotalPadres = ingresoAlimentante + ingresoProgenitorCustodio;

    porcentajeAlimentante = ingresoAlimentante / ingresoTotalPadres;
    porcentajeCustodio = ingresoProgenitorCustodio / ingresoTotalPadres;
    montoProporcional = gastosMensuales * porcentajeAlimentante;
  }

  let pensionSugerida = Math.max(pisoMinimoTotal, montoProporcional);

  if (discapacidad) {
    pensionSugerida *= 1.15;
    observaciones.push(
      "Discapacidad o necesidades especiales: se incrementa la pensión porque las necesidades particulares del alimentario pueden justificar un mayor aporte. Fundamento: artículos 323 y 329 del Código Civil."
    );
    recomendaciones.push(
      "Acompañar certificado de discapacidad, informes médicos, recetas, boletas de medicamentos y cualquier gasto permanente asociado al cuidado del alimentario."
    );
  }

  if (colegioParticular) {
    pensionSugerida *= 1.1;
    observaciones.push(
      "Educación privada: se consideran gastos educacionales compatibles con el interés superior del niño. Fundamento: artículo 323 del Código Civil."
    );
    recomendaciones.push(
      "Acompañar comprobantes de matrícula, mensualidades, útiles escolares, transporte y otros gastos educacionales."
    );
  }

  if (gastosExtraordinarios) {
    pensionSugerida *= 1.1;
    observaciones.push(
      "Gastos extraordinarios permanentes: se consideran gastos médicos, escolares u otros desembolsos acreditables. Fundamento: artículos 323 y 329 del Código Civil."
    );
    recomendaciones.push(
      "Guardar boletas, transferencias, recetas médicas, certificados y comprobantes que acrediten la permanencia de los gastos extraordinarios."
    );
  }

  if (otrosHijos) {
    pensionSugerida *= 0.9;
    observaciones.push(
      "Existen otras cargas familiares del alimentante, lo que reduce proporcionalmente su capacidad económica. Fundamento: artículo 329 del Código Civil."
    );
    recomendaciones.push(
      "Acreditar la existencia de otros hijos o cargas familiares mediante certificados de nacimiento u otros antecedentes documentales."
    );
  }

  if (incumplimiento) {
    pensionSugerida *= 1.05;
    observaciones.push(
      "Existe incumplimiento reiterado o deuda alimenticia, pudiendo proceder medidas de apremio y otras consecuencias legales. Fundamento: Ley N° 14.908 y Ley N° 21.389."
    );
    recomendaciones.push(
      "Evaluar solicitar liquidación de deuda, medidas de apremio, retención de devolución de impuestos e inscripción en el Registro Nacional de Deudores de Pensiones de Alimentos."
    );
  }

  if (pensionSugerida > techoMaximo) {
    pensionSugerida = techoMaximo;
  }

  if (pensionSugerida === pisoMinimoTotal) {
    observaciones.push(
      "La pensión sugerida corresponde al piso mínimo legal establecido por la Ley N° 14.908."
    );
  }

  if (pensionSugerida === techoMaximo) {
    observaciones.push(
      "La pensión fue limitada al máximo legal equivalente al 50% de las rentas líquidas del alimentante."
    );
  }

  if (ingresoProgenitorCustodio > 0) {
    observaciones.push(
      "La distribución de la carga alimenticia fue calculada considerando la capacidad económica de ambos progenitores."
    );
  }

  if (recomendaciones.length === 0) {
    recomendaciones.push(
      "Reunir antecedentes de ingresos, gastos del alimentario, comprobantes de educación, salud, vivienda y cualquier documento que permita justificar el monto solicitado."
    );
  }

  const pensionUTM = pensionSugerida / valorUTM;
  const porcentajeIngreso = pensionSugerida / ingresoAlimentante;

  let riesgo: "bajo" | "medio" | "alto" = "bajo";

  if (porcentajeIngreso >= 0.4) {
    riesgo = "alto";
  } else if (porcentajeIngreso >= 0.25) {
    riesgo = "medio";
  }

  const informe = `
Conforme a los antecedentes ingresados, la pensión alimenticia sugerida asciende a ${Math.round(
    pensionSugerida
  ).toLocaleString("es-CL")} pesos, equivalente a ${pensionUTM.toFixed(2)} UTM.

El cálculo considera el piso mínimo legal, las capacidades económicas de los progenitores y las circunstancias especiales declaradas por el usuario.

Esta estimación constituye una referencia jurídica elaborada conforme a la Ley N° 14.908 y a los artículos 230, 323 y 329 del Código Civil chileno.
`;

  return {
    minimoPorHijo,
    pisoMinimoTotal,
    techoMaximo,
    montoProporcional,
    pensionSugerida,
    pensionUTM,
    porcentajeAlimentante,
    porcentajeCustodio,
    observaciones,
    riesgo,
    informe,
    recomendaciones,
  };
}