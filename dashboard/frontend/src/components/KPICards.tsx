import type { KPIs } from "../types";

interface Props {
  kpis: KPIs;
}

const cardStyle: React.CSSProperties = {
  background: "#fff",
  borderRadius: 8,
  padding: "16px 20px",
  boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
  minWidth: 140,
  flex: "1 1 140px",
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  color: "#6b7280",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  marginBottom: 4,
};

const valueStyle: React.CSSProperties = {
  fontSize: 28,
  fontWeight: 700,
  color: "#1a1a2e",
};

const gridStyle: React.CSSProperties = {
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
  marginBottom: 24,
};

interface CardDef {
  label: string;
  value: number | string;
  color: string;
}

export function KPICards({ kpis }: Props) {
  const cards: CardDef[] = [
    { label: "Total Cases", value: kpis.totalCases, color: "#3b82f6" },
    { label: "Clinic Visits", value: kpis.clinicVisits, color: "#8b5cf6" },
    { label: "OR Hours", value: kpis.orHours.toFixed(1), color: "#10b981" },
    { label: "RVUs", value: kpis.rvus.toFixed(1), color: "#f59e0b" },
    { label: "Cancellations", value: kpis.cancellations, color: "#ef4444" },
    { label: "No-Shows", value: kpis.noShows, color: "#ec4899" },
  ];

  return (
    <div style={gridStyle}>
      {cards.map((c) => (
        <div key={c.label} style={{ ...cardStyle, borderTop: `3px solid ${c.color}` }}>
          <div style={labelStyle}>{c.label}</div>
          <div style={valueStyle}>{c.value}</div>
        </div>
      ))}
    </div>
  );
}
