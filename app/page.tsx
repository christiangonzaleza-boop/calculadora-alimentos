"use client";

import { useState } from "react";
import Header from "./components/Header";
import { calcularPensionAlimentos } from "./lib/calculator";
import { obtenerFundamentosLegales } from "./lib/legalRules";
import type { PensionResult } from "./types/pension";

export default function Home() {
  const fundamentos = obtenerFundamentosLegales();

  const [ingreso, setIngreso] = useState("");
  const [hijos, setHijos] = useState("1");
  const [utm, setUtm] = useState("71506");
  const [gastosHijo, setGastosHijo] = useState("");
  const [ingresoCustodio, setIngresoCustodio] = useState("");

  const [discapacidad, setDiscapacidad] = useState(false);
  const [colegioParticular, setColegioParticular] = useState(false);
  const [gastosExtraordinarios, setGastosExtraordinarios] = useState(false);
  const [otrosHijos, setOtrosHijos] = useState(false);
  const [incumplimiento, setIncumplimiento] = useState(false);

 const [resultado, setResultado] = useState<PensionResult | null>(null);
  const [historial, setHistorial] = useState<
  {
    fecha: string;
    pension: number;
    utm: number;
    riesgo: string;
    hijos: number;
  }[]
>([]);

  function calcularPension() {
    const ingresoAlimentante = Number(ingreso);
    const numeroHijos = Number(hijos);
    const valorUTM = Number(utm);
    const gastos = Number(gastosHijo);
    const ingresoOtroProgenitor = Number(ingresoCustodio);

    if (ingresoAlimentante <= 0 || numeroHijos <= 0 || valorUTM <= 0) {
      alert("Debes ingresar ingreso líquido, número de hijos y valor UTM.");
      return;
    }

    const calculo = calcularPensionAlimentos({
      ingresoAlimentante,
      numeroHijos,
      valorUTM,
      gastosMensuales: gastos,
      ingresoProgenitorCustodio: ingresoOtroProgenitor,
      discapacidad,
      colegioParticular,
      gastosExtraordinarios,
      otrosHijos,
      incumplimiento,
    });

    setResultado(calculo);

    setHistorial((prev) => [
      {
        fecha: new Date().toLocaleString("es-CL"),
        pension: calculo.pensionSugerida,
        utm: calculo.pensionUTM,
        riesgo: calculo.riesgo,
        hijos: numeroHijos,
      },
      ...prev,
    ]);
  }

  function limpiarFormulario() {
    setIngreso("");
    setHijos("1");
    setUtm("71506");
    setGastosHijo("");
    setIngresoCustodio("");
    setDiscapacidad(false);
    setColegioParticular(false);
    setGastosExtraordinarios(false);
    setOtrosHijos(false);
    setIncumplimiento(false);
    setResultado(null);
  }

  function borrarHistorial() {
    setHistorial([]);
  }

  function formatoPesos(valor: number) {
    return valor.toLocaleString("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0,
    });
  }

  function formatoPorcentaje(valor: number) {
    return (valor * 100).toFixed(1) + "%";
  }

  return (
    <main style={mainStyle}>
      <div style={containerStyle}>
        <Header />

         <h1
  style={{
    color: "#0f172a",
    fontSize: "36px",
    marginBottom: "10px",
    fontWeight: "700",
  }}
>
  ⚖️ Calculadora Inteligente de Pensión de Alimentos
</h1>

<p
  style={{
    color: "#64748b",
    fontSize: "17px",
    marginTop: 0,
    marginBottom: "35px",
  }}
>
  Estimación referencial conforme a la Ley Nº 14.908, Código Civil y criterios
  de proporcionalidad aplicados en materia de alimentos.
</p>

        <p style={{ marginBottom: "30px" }}>
          Estimación referencial conforme a la Ley N° 14.908 y al Código Civil chileno.
        </p>

        <h2 style={sectionTitle}>Datos principales</h2>

        <div style={fieldGroup}>
          <label>Ingreso líquido mensual del alimentante</label>
          <input type="number" value={ingreso} onChange={(e) => setIngreso(e.target.value)} placeholder="Ej: 900000" style={inputStyle} />
        </div>

        <div style={fieldGroup}>
          <label>Número de hijos beneficiarios</label>
          <input type="number" value={hijos} onChange={(e) => setHijos(e.target.value)} placeholder="Ej: 1" style={inputStyle} />
        </div>

        <div style={fieldGroup}>
          <label>Valor UTM vigente</label>
          <input type="number" value={utm} onChange={(e) => setUtm(e.target.value)} placeholder="Ej: 71506" style={inputStyle} />
        </div>

        <h2 style={sectionTitle}>Gastos y proporcionalidad</h2>

        <div style={fieldGroup}>
          <label>Gastos mensuales totales del hijo o hijos</label>
          <input type="number" value={gastosHijo} onChange={(e) => setGastosHijo(e.target.value)} placeholder="Ej: 600000" style={inputStyle} />
        </div>

        <div style={fieldGroup}>
          <label>Ingreso líquido mensual del progenitor custodio</label>
          <input type="number" value={ingresoCustodio} onChange={(e) => setIngresoCustodio(e.target.value)} placeholder="Ej: 600000" style={inputStyle} />
        </div>

        <h2 style={sectionTitle}>Circunstancias jurídicas relevantes</h2>

        <label style={checkStyle}>
          <input type="checkbox" checked={discapacidad} onChange={(e) => setDiscapacidad(e.target.checked)} />
          El hijo presenta discapacidad o necesidades especiales de salud
        </label>

        <label style={checkStyle}>
          <input type="checkbox" checked={colegioParticular} onChange={(e) => setColegioParticular(e.target.checked)} />
          Existen gastos de colegio particular o educación privada
        </label>

        <label style={checkStyle}>
          <input type="checkbox" checked={gastosExtraordinarios} onChange={(e) => setGastosExtraordinarios(e.target.checked)} />
          Existen gastos extraordinarios permanentes
        </label>

        <label style={checkStyle}>
          <input type="checkbox" checked={otrosHijos} onChange={(e) => setOtrosHijos(e.target.checked)} />
          El alimentante tiene otros hijos o cargas familiares
        </label>

        <label style={checkStyle}>
          <input type="checkbox" checked={incumplimiento} onChange={(e) => setIncumplimiento(e.target.checked)} />
          Existe incumplimiento reiterado o deuda de alimentos
        </label>

        <button onClick={calcularPension} style={buttonStyle}>
          Calcular Pensión
        </button>

        <div style={actionPanel}>
          <button onClick={limpiarFormulario} style={secondaryButtonStyle}>
            Limpiar formulario
          </button>

          <button onClick={() => window.print()} style={printButtonStyle}>
            Imprimir / Guardar PDF
          </button>

          <button onClick={borrarHistorial} style={dangerButtonStyle}>
            Borrar historial
          </button>
        </div>

        {resultado && (
          <div style={resultBox}>
            <h2 style={{ color: "#003366" }}>Resultado estimado</h2>

            <div style={executiveSummaryBox}>
              <h2 style={{ color: "#003366", marginTop: 0 }}>📋 Resumen Ejecutivo</h2>

              <div style={summaryGrid}>
                <div style={summaryCard}>
                  <strong>Pensión sugerida</strong>
                  <span style={summaryValue}>{formatoPesos(resultado.pensionSugerida)}</span>
                </div>

                <div style={summaryCard}>
                  <strong>Equivalente UTM</strong>
                  <span style={summaryValue}>{resultado.pensionUTM.toFixed(2)} UTM</span>
                </div>

                <div style={summaryCard}>
                  <strong>Riesgo jurídico</strong>
                  <span style={summaryValue}>
                    {resultado.riesgo === "alto" && "🔴 Alto"}
                    {resultado.riesgo === "medio" && "🟡 Medio"}
                    {resultado.riesgo === "bajo" && "🟢 Bajo"}
                  </span>
                </div>

                <div style={summaryCard}>
                  <strong>Tope legal 50%</strong>
                  <span style={summaryValue}>
                    {resultado.pensionSugerida <= resultado.techoMaximo ? "✅ Respeta" : "⚠️ Supera"}
                  </span>
                </div>
              </div>
            </div>

            <p><strong>Piso mínimo por hijo:</strong> {formatoPesos(resultado.minimoPorHijo)}</p>
            <p><strong>Piso mínimo legal total:</strong> {formatoPesos(resultado.pisoMinimoTotal)}</p>
            <p><strong>Techo máximo legal:</strong> {formatoPesos(resultado.techoMaximo)}</p>
            <p><strong>Monto por proporcionalidad:</strong> {formatoPesos(resultado.montoProporcional)}</p>
            <p><strong>Aporte proporcional del alimentante:</strong> {formatoPorcentaje(resultado.porcentajeAlimentante)}</p>
            <p><strong>Aporte proporcional del progenitor custodio:</strong> {formatoPorcentaje(resultado.porcentajeCustodio)}</p>

            <hr style={{ margin: "20px 0" }} />

            <h2 style={{ color: "#166534" }}>
              Pensión sugerida: {formatoPesos(resultado.pensionSugerida)}
            </h2>

            <div
              style={{
                marginTop: "12px",
                padding: "12px",
                borderRadius: "8px",
                background:
                  resultado.riesgo === "alto"
                    ? "#7f1d1d"
                    : resultado.riesgo === "medio"
                    ? "#78350f"
                    : "#14532d",
                color: "white",
                fontWeight: "bold",
              }}
            >
              {resultado.riesgo === "alto" && "🔴 Riesgo jurídico: Alto"}
              {resultado.riesgo === "medio" && "🟡 Riesgo jurídico: Medio"}
              {resultado.riesgo === "bajo" && "🟢 Riesgo jurídico: Bajo"}
            </div>

            <div style={comparisonBox}>
              <h3 style={{ color: "#003366", marginBottom: "15px" }}>
                Comparación visual del monto
              </h3>

              <p><strong>Piso mínimo legal:</strong> {formatoPesos(resultado.pisoMinimoTotal)}</p>
              <div style={barBackground}>
                <div style={{ ...barFill, width: `${Math.min(100, (resultado.pisoMinimoTotal / resultado.techoMaximo) * 100)}%`, background: "#64748b" }} />
              </div>

              <p><strong>Pensión sugerida:</strong> {formatoPesos(resultado.pensionSugerida)}</p>
              <div style={barBackground}>
                <div style={{ ...barFill, width: `${Math.min(100, (resultado.pensionSugerida / resultado.techoMaximo) * 100)}%`, background: "#16a34a" }} />
              </div>

              <p><strong>Techo máximo legal:</strong> {formatoPesos(resultado.techoMaximo)}</p>
              <div style={barBackground}>
                <div style={{ ...barFill, width: "100%", background: "#1e3a8a" }} />
              </div>
            </div>

            <h3 style={{ color: "#1e40af" }}>
              Equivalente: {resultado.pensionUTM.toFixed(2)} UTM
            </h3>

            <div style={informeBox}>
              <h3 style={{ color: "#003366", marginTop: 0 }}>📑 Informe jurídico automático</h3>
              <p style={{ whiteSpace: "pre-line", lineHeight: "1.6" }}>{resultado.informe}</p>
            </div>
            <button
  onClick={() => navigator.clipboard.writeText(resultado.informe)}
  style={copyButtonStyle}
>
  Copiar informe jurídico
</button>

            {resultado.observaciones.length > 0 && (
              <div style={observacionesBox}>
                <h3 style={{ color: "#fbbf24" }}>Observaciones jurídicas</h3>

                <div style={{ display: "grid", gap: "12px" }}>
                  {resultado.observaciones.map((obs: string, index: number) => (
                    <div key={index} style={observacionCard}>
                      <strong style={{ color: "#fbbf24" }}>⚖️ Observación {index + 1}</strong>
                      <p style={{ marginTop: "6px", marginBottom: 0 }}>{obs}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resultado.recomendaciones.length > 0 && (
              <div style={recomendacionesBox}>
                <h3 style={{ color: "#065f46", marginTop: 0 }}>
                  💡 Recomendaciones jurídicas
                </h3>

                <div style={{ display: "grid", gap: "12px" }}>
                  {resultado.recomendaciones.map((rec: string, index: number) => (
                    <div key={index} style={recomendacionCard}>
                      <strong>✅ Recomendación {index + 1}</strong>
                      <p style={{ marginTop: "6px", marginBottom: 0 }}>{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={normativaBox}>
              Base normativa: Ley N° 14.908, artículos 3, 6 y 7; Código Civil,
              artículos 323, 329 y 230.
            </div>
          </div>
        )}

        {historial.length > 0 && (
          <div style={historialBox}>
            <h2 style={{ color: "#003366" }}>🕘 Historial de cálculos</h2>

            {historial.map((item, index) => (
              <div key={index} style={historialCard}>
                <strong>{item.fecha}</strong>
                <p>Pensión sugerida: {formatoPesos(item.pension)}</p>
                <p>Equivalente UTM: {item.utm.toFixed(2)} UTM</p>
                <p>Hijos beneficiarios: {item.hijos}</p>
                <p>Riesgo jurídico: {item.riesgo}</p>
              </div>
            ))}
          </div>
        )}

        <div style={fundamentosBox}>
          <h2 style={{ color: "#003366" }}>Fundamentos jurídicos aplicados</h2>

          {fundamentos.map((item, index) => (
            <div key={index} style={{ marginTop: "15px" }}>
              <strong>{item.titulo}</strong>
              <p>{item.descripcion}</p>
              <small>{item.norma}</small>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

const mainStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(180deg,#f8fafc 0%,#eef2ff 100%)",
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
  fontFamily: "Inter, Arial, sans-serif",
  padding: "50px",
};

 const containerStyle = {
  background: "white",
  padding: "45px",
  borderRadius: "22px",
  boxShadow: "0 20px 60px rgba(15,23,42,.08)",
  width: "100%",
  maxWidth: "1100px",
  border: "1px solid #e2e8f0",
};

const sectionTitle = {
  color: "#003366",
  fontSize: "22px",
  marginTop: "30px",
};

 const fieldGroup = {
  marginBottom: "22px",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginTop: "8px",
  borderRadius: "12px",
  border: "1px solid #dbe4ef",
  fontSize: "16px",
  outline: "none",
  background: "#ffffff",
  transition: ".25s",
};

const checkStyle = {
  display: "block",
  marginTop: "12px",
  marginBottom: "12px",
  cursor: "pointer",
  fontSize: "15px",
};

const buttonStyle = {
  width: "100%",
  background:
    "linear-gradient(135deg,#2563eb,#1d4ed8)",
  color: "white",
  padding: "16px",
  border: "none",
  borderRadius: "12px",
  fontSize: "17px",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "25px",
};

const actionPanel = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: "10px",
  marginTop: "15px",
};

const secondaryButtonStyle = {
  background: "#64748b",
  color: "white",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const printButtonStyle = {
  background: "#111827",
  color: "white",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const dangerButtonStyle = {
  background: "#991b1b",
  color: "white",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const resultBox = {
  marginTop: "35px",
  background: "#ffffff",
  padding: "30px",
  borderRadius: "18px",
  border: "1px solid #dbe4ef",
  boxShadow: "0 10px 25px rgba(15,23,42,.05)",
};

const executiveSummaryBox = {
  marginBottom: "30px",
  background:
    "linear-gradient(135deg,#eff6ff,#dbeafe)",
  padding: "25px",
  borderRadius: "18px",
  border: "1px solid #bfdbfe",
};

const summaryGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "15px",
};

const summaryCard = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "15px",
  border: "1px solid #e2e8f0",
  display: "flex",
  flexDirection: "column" as const,
  gap: "10px",
  boxShadow: "0 6px 15px rgba(15,23,42,.05)",
};


const summaryValue = {
  fontSize: "20px",
  fontWeight: "bold",
  color: "#003366",
};

const comparisonBox = {
  marginTop: "20px",
  background: "#f8fafc",
  padding: "20px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
};

const barBackground = {
  width: "100%",
  height: "12px",
  background: "#e2e8f0",
  borderRadius: "999px",
  overflow: "hidden",
  marginTop: "8px",
  marginBottom: "16px",
};

const barFill = {
  height: "100%",
  borderRadius: "999px",
};

const informeBox = {
  marginTop: "20px",
  background: "#fefce8",
  padding: "20px",
  borderRadius: "10px",
  border: "1px solid #fde68a",
  color: "#422006",
};

const observacionesBox = {
  marginTop: "20px",
  background: "#1e293b",
  padding: "15px",
  borderRadius: "8px",
  borderLeft: "4px solid #f59e0b",
};

const observacionCard = {
  background: "#0f172a",
  padding: "14px",
  borderRadius: "8px",
  border: "1px solid #334155",
  color: "#f8fafc",
  lineHeight: "1.5",
};

const recomendacionesBox = {
  marginTop: "20px",
  background: "#ecfdf5",
  padding: "20px",
  borderRadius: "10px",
  border: "1px solid #a7f3d0",
};

const recomendacionCard = {
  background: "white",
  padding: "14px",
  borderRadius: "8px",
  border: "1px solid #bbf7d0",
  color: "#064e3b",
  lineHeight: "1.5",
};

const normativaBox = {
  marginTop: "15px",
  background: "#eff6ff",
  padding: "15px",
  borderRadius: "8px",
  color: "#1e3a8a",
};

const historialBox = {
  marginTop: "25px",
  background: "#f8fafc",
  padding: "20px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
};

const historialCard = {
  background: "white",
  padding: "14px",
  borderRadius: "8px",
  border: "1px solid #e2e8f0",
  marginTop: "12px",
};

const fundamentosBox = {
  marginTop: "20px",
  background: "#f1f5f9",
  padding: "20px",
  borderRadius: "10px",
};
const copyButtonStyle = {
  width: "100%",
  background: "#2563eb",
  color: "white",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "10px",
};