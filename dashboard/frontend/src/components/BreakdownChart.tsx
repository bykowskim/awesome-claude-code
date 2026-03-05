interface BarItem {
  label: string;
  value: number;
}

interface Props {
  title: string;
  items: BarItem[];
  color?: string;
}

export function BreakdownChart({ title, items, color = "#8b5cf6" }: Props) {
  if (items.length === 0) return null;
  const maxVal = Math.max(...items.map((i) => i.value), 1);

  return (
    <div style={{ background: "#fff", borderRadius: 8, padding: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", flex: "1 1 300px" }}>
      <h3 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 600 }}>{title}</h3>
      {items.map((item) => (
        <div key={item.label} style={{ marginBottom: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 2 }}>
            <span>{item.label}</span>
            <span style={{ fontWeight: 600 }}>{item.value}</span>
          </div>
          <div style={{ background: "#e5e7eb", borderRadius: 4, height: 8, overflow: "hidden" }}>
            <div
              style={{
                background: color,
                height: "100%",
                width: `${(item.value / maxVal) * 100}%`,
                borderRadius: 4,
                transition: "width 0.3s",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
