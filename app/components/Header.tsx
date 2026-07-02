export default function Header() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg,#0f172a,#1e3a8a)",
        color: "white",
        padding: "35px",
        borderRadius: "18px",
        marginBottom: "35px",
        boxShadow: "0 15px 35px rgba(15,23,42,.25)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "34px",
              fontWeight: "700",
            }}
          >
            ⚖️ Calculadora Inteligente de Pensión de Alimentos
          </h1>

          <p
            style={{
              marginTop: "12px",
              marginBottom: 0,
              fontSize: "16px",
              color: "#cbd5e1",
            }}
          >
            Plataforma LegalTech • Legislación Chilena • Ley N° 14.908
          </p>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,.12)",
            padding: "12px 18px",
            borderRadius: "12px",
            fontSize: "14px",
          }}
        >
          Versión 1.0
        </div>
      </div>
    </div>
  );
}