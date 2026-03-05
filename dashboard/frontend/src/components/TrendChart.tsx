import type { WeeklyTrendPoint } from "../types";

interface Props {
  data: WeeklyTrendPoint[];
}

const CHART_HEIGHT = 180;
const BAR_COLOR = "#3b82f6";

export function TrendChart({ data }: Props) {
  if (data.length === 0) return <p style={{ color: "#9ca3af" }}>No trend data available.</p>;

  const maxCases = Math.max(...data.map((d) => d.cases), 1);
  const barWidth = Math.max(Math.min(40, 600 / data.length - 4), 8);
  const svgWidth = data.length * (barWidth + 4) + 40;

  return (
    <div style={{ background: "#fff", borderRadius: 8, padding: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 24 }}>
      <h3 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 600 }}>Weekly Cases Trend</h3>
      <div style={{ overflowX: "auto" }}>
        <svg width={svgWidth} height={CHART_HEIGHT + 30} role="img" aria-label="Weekly cases bar chart">
          {data.map((d, i) => {
            const h = (d.cases / maxCases) * CHART_HEIGHT;
            const x = i * (barWidth + 4) + 30;
            const y = CHART_HEIGHT - h;
            return (
              <g key={d.week}>
                <rect x={x} y={y} width={barWidth} height={h} fill={BAR_COLOR} rx={2} />
                <title>{`${d.week}: ${d.cases} cases`}</title>
                <text
                  x={x + barWidth / 2}
                  y={CHART_HEIGHT + 14}
                  textAnchor="middle"
                  fontSize={9}
                  fill="#6b7280"
                >
                  {d.week.replace(/^\d{4}-/, "")}
                </text>
              </g>
            );
          })}
          {/* Y-axis labels */}
          <text x={0} y={12} fontSize={10} fill="#6b7280">{maxCases}</text>
          <text x={0} y={CHART_HEIGHT} fontSize={10} fill="#6b7280">0</text>
        </svg>
      </div>
    </div>
  );
}
