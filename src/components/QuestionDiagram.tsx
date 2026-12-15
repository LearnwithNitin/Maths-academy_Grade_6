import type { VisualDiagramSpec } from '../curriculum/types';

interface QuestionDiagramProps {
  diagram: VisualDiagramSpec;
}

function polygonPoints(sides: number, cx: number, cy: number, r: number): string {
  return Array.from({ length: sides }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

export function QuestionDiagram({ diagram }: QuestionDiagramProps) {
  if (diagram.type === 'triangular-dots') {
    return (
      <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 420 110"
          className="w-full max-w-[420px] h-auto mx-auto"
          role="img"
          aria-label="Triangular dot sequence showing Terms 1 through 4"
        >
          {diagram.terms.map((n, idx) => {
            const cx = 52 + idx * 104;
            const gap = 14;
            const dots: Array<{ x: number; y: number }> = [];
            for (let row = 0; row < n; row++) {
              const count = row + 1;
              const startX = cx - ((count - 1) * gap) / 2;
              for (let col = 0; col < count; col++) {
                dots.push({ x: startX + col * gap, y: 20 + row * 13 });
              }
            }
            const total = (n * (n + 1)) / 2;
            return (
              <g key={n}>
                {dots.map((d, i) => (
                  <circle key={i} cx={d.x} cy={d.y} r="4.2" fill="#0b2a86" />
                ))}
                <text
                  x={cx}
                  y={96}
                  textAnchor="middle"
                  className="fill-slate-600 font-mono text-[11px] font-semibold"
                >
                  T{n} = {total}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (diagram.type === 'polygon-sequence') {
    return (
      <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 420 105"
          className="w-full max-w-[420px] h-auto mx-auto"
          role="img"
          aria-label="Regular polygons sequence: triangle, square, pentagon, hexagon"
        >
          {diagram.sideCounts.map((sides, idx) => {
            const cx = 55 + idx * 102;
            return (
              <g key={sides}>
                <polygon
                  points={polygonPoints(sides, cx, 44, 28)}
                  fill="rgba(15,41,74,0.08)"
                  stroke="#0b2a86"
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y={92}
                  textAnchor="middle"
                  className="fill-slate-600 font-mono text-[11px] font-semibold"
                >
                  Shape {idx + 1} ({sides})
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (diagram.type === 'stacked-triangles') {
    return (
      <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 400 115"
          className="w-full max-w-[400px] h-auto mx-auto"
          role="img"
          aria-label="Stacked equilateral triangles in stages 1, 2, and 3"
        >
          {diagram.stages.map((stage, idx) => {
            const cx = 65 + idx * 130;
            const unit = 22;
            const h = unit * 0.866;
            const topY = 18;
            const polys: React.ReactElement[] = [];
            for (let r = 0; r < stage; r++) {
              const rowStartX = cx - ((r + 1) * unit) / 2;
              const yT = topY + r * h;
              const yB = yT + h;
              for (let c = 0; c <= r; c++) {
                const xl = rowStartX + c * unit;
                polys.push(
                  <polygon
                    key={`u-${stage}-${r}-${c}`}
                    points={`${xl + unit / 2},${yT} ${xl + unit},${yB} ${xl},${yB}`}
                    fill="rgba(234,179,8,0.25)"
                    stroke="#0b2a86"
                    strokeWidth="1.5"
                  />
                );
              }
              for (let c = 0; c < r; c++) {
                const xl = rowStartX + (c + 0.5) * unit;
                polys.push(
                  <polygon
                    key={`d-${stage}-${r}-${c}`}
                    points={`${xl},${yT} ${xl + unit},${yT} ${xl + unit / 2},${yB}`}
                    fill="rgba(15,41,74,0.08)"
                    stroke="#0b2a86"
                    strokeWidth="1.5"
                  />
                );
              }
            }
            return (
              <g key={stage}>
                {polys}
                <text
                  x={cx}
                  y={102}
                  textAnchor="middle"
                  className="fill-slate-600 font-mono text-[11px] font-semibold"
                >
                  Stage {stage} ({stage * stage})
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (diagram.type === 'angle-measure') {
    const rad = (diagram.degrees * Math.PI) / 180;
    const cx = 150;
    const cy = 110;
    const len = 82;
    const x2 = cx + len * Math.cos(-rad);
    const y2 = cy + len * Math.sin(-rad);
    const arcR = 32;
    const ax = cx + arcR * Math.cos(-rad);
    const ay = cy + arcR * Math.sin(-rad);
    const largeArc = diagram.degrees > 180 ? 1 : 0;

    return (
      <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 300 140"
          className="w-full max-w-[300px] h-auto mx-auto"
          role="img"
          aria-label={`Angle diagram showing ${diagram.label ?? `${diagram.degrees} degrees`}`}
        >
          <path
            d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`}
            fill="none"
            stroke="#fbb90b"
            strokeWidth="3"
          />
          <line x1={cx} y1={cy} x2={cx + len} y2={cy} stroke="#0b2a86" strokeWidth="3" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke="#15379a" strokeWidth="3" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="4.5" fill="#fbb90b" stroke="#0b2a86" strokeWidth="1.5" />
          {diagram.label && (
            <text
              x={cx + 46}
              y={cy - 18}
              className="fill-navy-900 font-mono text-[12px] font-bold"
            >
              {diagram.label}
            </text>
          )}
        </svg>
      </div>
    );
  }

  if (diagram.type === 'bar-chart') {
    const chartH = 110;
    const baseY = 130;
    return (
      <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <p className="text-xs font-semibold text-navy-900 text-center mb-2">{diagram.title}</p>
        <svg
          viewBox="0 0 380 155"
          className="w-full max-w-[380px] h-auto mx-auto"
          role="img"
          aria-label={`Bar chart titled ${diagram.title}`}
        >
          <line x1="40" y1="20" x2="40" y2={baseY} stroke="#0b2a86" strokeWidth="1.5" />
          <line x1="40" y1={baseY} x2="360" y2={baseY} stroke="#0b2a86" strokeWidth="1.5" />
          {[0, 0.5, 1].map((ratio) => {
            const val = Math.round(diagram.maxValue * ratio);
            const y = baseY - ratio * chartH;
            return (
              <g key={ratio}>
                <line x1="36" y1={y} x2="360" y2={y} stroke="rgba(11,42,134,0.12)" strokeDasharray="3 3" />
                <text x="32" y={y + 4} textAnchor="end" className="fill-slate-500 font-mono text-[10px]">
                  {val}
                </text>
              </g>
            );
          })}
          {diagram.bars.map((bar, idx) => {
            const slotW = 300 / diagram.bars.length;
            const barW = Math.min(44, slotW - 16);
            const x = 52 + idx * slotW + (slotW - barW) / 2;
            const h = (bar.value / diagram.maxValue) * chartH;
            const y = baseY - h;
            return (
              <g key={bar.label}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={h}
                  rx="4"
                  fill={idx % 2 === 0 ? '#0b2a86' : '#fbb90b'}
                />
                <text
                  x={x + barW / 2}
                  y={y - 5}
                  textAnchor="middle"
                  className="fill-navy-900 font-mono text-[11px] font-semibold"
                >
                  {bar.value}
                </text>
                <text
                  x={x + barW / 2}
                  y={baseY + 15}
                  textAnchor="middle"
                  className="fill-slate-700 text-[10px] font-medium"
                >
                  {bar.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (diagram.type === 'supercell-row') {
    return (
      <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          {diagram.values.map((val, idx) => (
            <div
              key={idx}
              className="w-16 h-12 bg-white border-2 border-navy-900 rounded-lg flex items-center justify-center font-mono text-sm font-bold text-navy-900"
            >
              {val}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagram.type === 'rectangle-grid') {
    const cell = 24;
    const wPx = diagram.width * cell;
    const hPx = diagram.height * cell;
    const padX = 52;
    const padY = 26;
    const svgW = Math.max(280, wPx + padX * 2);
    const svgH = hPx + padY * 2 + 12;
    const ox = (svgW - wPx) / 2;
    const oy = padY;

    return (
      <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full max-w-[360px] h-auto mx-auto"
          role="img"
          aria-label={`Rectangle ${diagram.width} ${diagram.unit} by ${diagram.height} ${diagram.unit}`}
        >
          <rect
            x={ox}
            y={oy}
            width={wPx}
            height={hPx}
            fill="rgba(11,42,134,0.06)"
            stroke="#0b2a86"
            strokeWidth="2.5"
          />
          {Array.from({ length: diagram.width - 1 }, (_, i) => (
            <line
              key={`v-${i}`}
              x1={ox + (i + 1) * cell}
              y1={oy}
              x2={ox + (i + 1) * cell}
              y2={oy + hPx}
              stroke="rgba(11,42,134,0.22)"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: diagram.height - 1 }, (_, i) => (
            <line
              key={`h-${i}`}
              x1={ox}
              y1={oy + (i + 1) * cell}
              x2={ox + wPx}
              y2={oy + (i + 1) * cell}
              stroke="rgba(11,42,134,0.22)"
              strokeWidth="1"
            />
          ))}
          {diagram.showDiagonal && (
            <>
              <polygon
                points={`${ox},${oy + hPx} ${ox + wPx},${oy + hPx} ${ox + wPx},${oy}`}
                fill="rgba(251,185,11,0.28)"
                stroke="#0b2a86"
                strokeWidth="2"
              />
              <line
                x1={ox}
                y1={oy + hPx}
                x2={ox + wPx}
                y2={oy}
                stroke="#7a5600"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
            </>
          )}
          <text
            x={ox + wPx / 2}
            y={oy + hPx + 20}
            textAnchor="middle"
            className="fill-navy-900 font-mono text-[12px] font-bold"
          >
            {diagram.width} {diagram.unit}
          </text>
          <text
            x={ox - 10}
            y={oy + hPx / 2 + 4}
            textAnchor="end"
            className="fill-navy-900 font-mono text-[12px] font-bold"
          >
            {diagram.height} {diagram.unit}
          </text>
        </svg>
      </div>
    );
  }

  if (diagram.type === 'fraction-strip') {
    const barW = 320;
    const barH = 38;
    const ox = 30;
    const oy = 24;
    const partW = barW / diagram.denominator;

    return (
      <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 380 88"
          className="w-full max-w-[380px] h-auto mx-auto"
          role="img"
          aria-label={`Fraction strip showing ${diagram.numerator} out of ${diagram.denominator} equal parts shaded`}
        >
          {Array.from({ length: diagram.denominator }, (_, i) => (
            <rect
              key={i}
              x={ox + i * partW}
              y={oy}
              width={partW}
              height={barH}
              fill={i < diagram.numerator ? '#fbb90b' : '#FFFFFF'}
              stroke="#0b2a86"
              strokeWidth="2"
            />
          ))}
          <text
            x={190}
            y={79}
            textAnchor="middle"
            className="fill-navy-900 font-mono text-[12px] font-semibold"
          >
            {diagram.label ?? `${diagram.numerator} shaded of ${diagram.denominator} equal parts`}
          </text>
        </svg>
      </div>
    );
  }

  if (diagram.type === 'integer-line') {
    const span = diagram.max - diagram.min;
    const leftX = 28;
    const rightX = 372;
    const stepX = (rightX - leftX) / span;
    const cy = 52;

    return (
      <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 400 88"
          className="w-full max-w-[400px] h-auto mx-auto"
          role="img"
          aria-label={`Integer number line from ${diagram.min} to ${diagram.max}`}
        >
          <line x1={leftX - 10} y1={cy} x2={rightX + 10} y2={cy} stroke="#0b2a86" strokeWidth="2.5" />
          {Array.from({ length: span + 1 }, (_, i) => {
            const val = diagram.min + i;
            const x = leftX + i * stepX;
            const isHighlighted = diagram.highlights.includes(val);
            const isZero = val === 0;
            return (
              <g key={val}>
                <line
                  x1={x}
                  y1={cy - (isZero ? 10 : 6)}
                  x2={x}
                  y2={cy + (isZero ? 10 : 6)}
                  stroke={isZero ? '#7a5600' : '#0b2a86'}
                  strokeWidth={isZero ? 2.5 : 1.5}
                />
                {isHighlighted && (
                  <circle cx={x} cy={cy} r="6.5" fill="#fbb90b" stroke="#0b2a86" strokeWidth="2" />
                )}
                <text
                  x={x}
                  y={cy + 24}
                  textAnchor="middle"
                  className={`font-mono text-[10px] ${
                    isHighlighted || isZero ? 'fill-navy-900 font-bold' : 'fill-slate-500'
                  }`}
                >
                  {val > 0 ? `+${val}` : val}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // matchstick-squares
  return (
    <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
      <svg
        viewBox="0 0 420 96"
        className="w-full max-w-[420px] h-auto mx-auto"
        role="img"
        aria-label="Connected matchstick squares: 1 square uses 4 straws, 2 use 7, 3 use 10"
      >
        {diagram.counts.map((cnt, idx) => {
          const offsetX = idx === 0 ? 28 : idx === 1 ? 120 : 244;
          const size = 34;
          const yT = 20;
          const yB = yT + size;
          return (
            <g key={cnt}>
              <line x1={offsetX} y1={yT} x2={offsetX} y2={yB} stroke="#0b2a86" strokeWidth="3.5" strokeLinecap="round" />
              {Array.from({ length: cnt }, (_, s) => {
                const x0 = offsetX + s * size;
                const x1 = x0 + size;
                return (
                  <g key={s}>
                    <line x1={x0} y1={yT} x2={x1} y2={yT} stroke="#15379a" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1={x0} y1={yB} x2={x1} y2={yB} stroke="#15379a" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1={x1} y1={yT} x2={x1} y2={yB} stroke="#fbb90b" strokeWidth="3.5" strokeLinecap="round" />
                  </g>
                );
              })}
              <text
                x={offsetX + (cnt * size) / 2}
                y={80}
                textAnchor="middle"
                className="fill-slate-600 font-mono text-[11px] font-semibold"
              >
                {cnt} sq ({3 * cnt + 1} straws)
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
