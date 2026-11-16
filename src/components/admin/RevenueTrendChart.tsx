import { useRef, useState } from "react";
import { formatCop } from "../../lib/format";

export interface RevenuePoint {
  key: string;
  label: string;
  shortLabel: string;
  cash: number;
}

const HEIGHT = 40;
const PAD_TOP = 4;
const PAD_BOTTOM = 3;
const PAD_X = 2;
const PLOT_H = HEIGHT - PAD_TOP - PAD_BOTTOM;

function compactCop(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (value >= 1_000) return `$${Math.round(value / 1000)}K`;
  return `$${value}`;
}

/** Curva suave (Catmull-Rom -> Bézier) en vez de segmentos rectos — el
 * efecto "tipo Facebook" que pidió el jefe. Tensión conservadora (1/6)
 * para no generar sobrepicos que inventen valores entre puntos reales. */
function smoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  const d = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d.push(`C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x} ${p2.y}`);
  }
  return d.join(" ");
}

/**
 * Línea de ingresos mensuales (serie única, color sostenido) con relleno
 * de área, cruce+tooltip al pasar el mouse, y clic/foco para "quedarse"
 * viendo un mes — ver skill de dataviz: forma = tendencia en el tiempo
 * de una sola serie -> línea/área, un solo tono, sin necesidad de
 * leyenda.
 */
export default function RevenueTrendChart({
  data,
  selectedKey,
  onSelect,
}: {
  data: RevenuePoint[];
  selectedKey: string;
  onSelect: (key: string) => void;
}) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const max = Math.max(1, ...data.map((d) => d.cash));
  const n = data.length;
  const plotW = 100 - PAD_X * 2;

  const xAt = (i: number) => (n <= 1 ? 50 : PAD_X + (plotW * i) / (n - 1));
  const yAt = (cash: number) => PAD_TOP + PLOT_H * (1 - cash / max);

  const points = data.map((d, i) => ({ x: xAt(i), y: yAt(d.cash) }));
  const linePath = smoothPath(points);
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${PAD_TOP + PLOT_H} L ${points[0].x} ${PAD_TOP + PLOT_H} Z`
      : "";

  const activeIndex = hoverIndex ?? data.findIndex((d) => d.key === selectedKey);
  const active = activeIndex >= 0 ? data[activeIndex] : null;
  const activePoint = activeIndex >= 0 ? points[activeIndex] : null;

  const updateHoverFromClientX = (clientX: number) => {
    const el = overlayRef.current;
    if (!el || n === 0) return;
    const rect = el.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const index = n <= 1 ? 0 : Math.round(fraction * (n - 1));
    setHoverIndex(index);
  };

  const gridLines = [0, 0.5, 1].map((f) => ({
    y: PAD_TOP + PLOT_H * f,
    value: max * (1 - f),
  }));

  return (
    <div>
      <div className="flex gap-3">
        <div className="relative w-12 shrink-0 text-right">
          {gridLines.map((g) => (
            <span
              key={g.y}
              className="absolute right-0 -translate-y-1/2 text-[10px] text-bone/40"
              style={{ top: `${(g.y / HEIGHT) * 100}%` }}
            >
              {compactCop(g.value)}
            </span>
          ))}
        </div>

        <div
          ref={overlayRef}
          className="relative h-56 flex-1 cursor-pointer touch-none"
          onPointerMove={(e) => updateHoverFromClientX(e.clientX)}
          onPointerLeave={() => setHoverIndex(null)}
          onClick={() => {
            if (activeIndex >= 0) onSelect(data[activeIndex].key);
          }}
        >
          <svg viewBox={`0 0 100 ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            {gridLines.map((g) => (
              <line
                key={g.y}
                x1={0}
                x2={100}
                y1={g.y}
                y2={g.y}
                stroke="currentColor"
                strokeWidth={0.3}
                className="text-gold/10"
              />
            ))}
            {areaPath && <path d={areaPath} fill="currentColor" className="text-gold/10" />}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="currentColor"
                strokeWidth={0.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                className="text-gold"
              />
            )}
            {activePoint && (
              <line
                x1={activePoint.x}
                x2={activePoint.x}
                y1={PAD_TOP}
                y2={PAD_TOP + PLOT_H}
                stroke="currentColor"
                strokeWidth={0.3}
                className="text-gold/30"
              />
            )}
            {points.map((p, i) => {
              const isSelected = data[i].key === selectedKey;
              const isActive = i === activeIndex;
              return (
                <circle
                  key={data[i].key}
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 1.6 : 1.1}
                  fill="currentColor"
                  stroke="black"
                  strokeOpacity={0}
                  className={isSelected || isActive ? "text-gold" : "text-gold/50"}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          {active && activePoint && (
            <div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-sm border border-gold/30 bg-obsidian px-3 py-2 text-center shadow-lg"
              style={{
                left: `${activePoint.x}%`,
                top: `${Math.max(0, (activePoint.y / HEIGHT) * 100 - 4)}%`,
              }}
            >
              <p className="whitespace-nowrap font-display text-base text-gold">{formatCop(active.cash)}</p>
              <p className="whitespace-nowrap text-[10px] uppercase tracking-widest2 text-bone/50">
                {active.label}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="ml-[60px] mt-2 flex justify-between gap-1">
        {data.map((d) => (
          <button
            key={d.key}
            type="button"
            onFocus={() => setHoverIndex(data.indexOf(d))}
            onBlur={() => setHoverIndex(null)}
            onClick={() => onSelect(d.key)}
            className={`flex-1 text-center text-[10px] uppercase tracking-widest2 transition-colors ${
              d.key === selectedKey ? "font-semibold text-gold" : "text-bone/50 hover:text-gold/80"
            }`}
          >
            {d.shortLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
