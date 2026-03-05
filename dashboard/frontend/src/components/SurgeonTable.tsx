import type { SurgeonRow } from "../types";

interface Props {
  rows: SurgeonRow[];
}

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "8px 12px",
  fontSize: 12,
  textTransform: "uppercase",
  color: "#6b7280",
  borderBottom: "2px solid #e5e7eb",
};

const tdStyle: React.CSSProperties = {
  padding: "8px 12px",
  fontSize: 14,
  borderBottom: "1px solid #f3f4f6",
};

export function SurgeonTable({ rows }: Props) {
  if (rows.length === 0) return null;

  return (
    <div style={{ background: "#fff", borderRadius: 8, padding: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 24 }}>
      <h3 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 600 }}>Per-Surgeon Breakdown</h3>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>Surgeon</th>
              <th style={thStyle}>Cases</th>
              <th style={thStyle}>Clinic Visits</th>
              <th style={thStyle}>OR Hours</th>
              <th style={thStyle}>RVUs</th>
              <th style={thStyle}>Cancellations</th>
              <th style={thStyle}>No-Shows</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.surgeonId}>
                <td style={{ ...tdStyle, fontWeight: 600 }}>{r.name}</td>
                <td style={tdStyle}>{r.cases}</td>
                <td style={tdStyle}>{r.clinicVisits}</td>
                <td style={tdStyle}>{r.orHours.toFixed(1)}</td>
                <td style={tdStyle}>{r.rvus.toFixed(1)}</td>
                <td style={tdStyle}>{r.cancellations}</td>
                <td style={tdStyle}>{r.noShows}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
