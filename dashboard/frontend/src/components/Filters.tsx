import type { DashboardFilters, SurgeonInfo } from "../types";

interface Props {
  filters: DashboardFilters;
  surgeons: SurgeonInfo[];
  onChange: (filters: DashboardFilters) => void;
  onApply: () => void;
}

const containerStyle: React.CSSProperties = {
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
  alignItems: "flex-end",
  marginBottom: 24,
  background: "#fff",
  borderRadius: 8,
  padding: 16,
  boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
};

const fieldStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 4,
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  color: "#374151",
};

const inputStyle: React.CSSProperties = {
  padding: "6px 10px",
  border: "1px solid #d1d5db",
  borderRadius: 6,
  fontSize: 14,
  outline: "none",
};

const btnStyle: React.CSSProperties = {
  padding: "6px 20px",
  background: "#3b82f6",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
};

export function Filters({ filters, surgeons, onChange, onApply }: Props) {
  return (
    <div style={containerStyle}>
      <div style={fieldStyle}>
        <label style={labelStyle}>Surgeon</label>
        <select
          style={inputStyle}
          value={filters.surgeonId}
          onChange={(e) => onChange({ ...filters, surgeonId: e.target.value })}
        >
          {surgeons.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
      <div style={fieldStyle}>
        <label style={labelStyle}>Start Date</label>
        <input
          type="date"
          style={inputStyle}
          value={filters.startDate}
          onChange={(e) => onChange({ ...filters, startDate: e.target.value })}
        />
      </div>
      <div style={fieldStyle}>
        <label style={labelStyle}>End Date</label>
        <input
          type="date"
          style={inputStyle}
          value={filters.endDate}
          onChange={(e) => onChange({ ...filters, endDate: e.target.value })}
        />
      </div>
      <button style={btnStyle} onClick={onApply}>
        Apply
      </button>
    </div>
  );
}
