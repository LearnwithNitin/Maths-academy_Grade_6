import { useEffect, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

type Ch9Mode = 'mirror-lines' | 'dot-reflect' | 'rotational-wheel';

interface Chapter9SymmetryLabProps {
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

interface ShapeSpec {
  id: string;
  name: string;
  points: string;
  mirrorAngles: number[]; // degrees from horizontal through centre
  rotationalOrder: number;
  smallestAngle: number;
  note: string;
}

function regularPoly(sides: number, cx: number, cy: number, r: number): string {
  return Array.from({ length: sides }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

const SYMMETRY_SHAPES: ShapeSpec[] = [
  {
    id: 'eq-tri',
    name: 'Equilateral Triangle',
    points: regularPoly(3, 160, 125, 76),
    mirrorAngles: [90, 30, 150],
    rotationalOrder: 3,
    smallestAngle: 120,
    note: 'Regular 3-gon: 3 lines of symmetry and rotational order 3 (matches every 120°).',
  },
  {
    id: 'square',
    name: 'Square',
    points: '95,60 225,60 225,190 95,190',
    mirrorAngles: [0, 90, 45, 135],
    rotationalOrder: 4,
    smallestAngle: 90,
    note: '4 lines of symmetry (2 midlines + 2 diagonals) and rotational order 4 (90°).',
  },
  {
    id: 'rectangle',
    name: 'Rectangle (Non-Square)',
    points: '72,78 248,78 248,172 72,172',
    mirrorAngles: [0, 90],
    rotationalOrder: 2,
    smallestAngle: 180,
    note: 'Only 2 lines of symmetry (vertical & horizontal midlines—diagonals do NOT fold cleanly) and rotational order 2 (180°).',
  },
  {
    id: 'hexagon',
    name: 'Regular Hexagon',
    points: regularPoly(6, 160, 125, 76),
    mirrorAngles: [0, 30, 60, 90, 120, 150],
    rotationalOrder: 6,
    smallestAngle: 60,
    note: 'Regular 6-gon: 6 lines of symmetry and rotational order 6 (matches every 60°).',
  },
  {
    id: 'parallelogram',
    name: 'General Parallelogram',
    points: '105,78 245,78 215,172 75,172',
    mirrorAngles: [],
    rotationalOrder: 2,
    smallestAngle: 180,
    note: 'Zero lines of symmetry, YET it still has rotational symmetry of order 2 (looks identical after a 180° half-turn!).',
  },
];

const INITIAL_MIRROR_CELLS = new Set(['1,1', '2,1', '2,2', '3,2', '3,3', '4,2', '4,1']);

export function Chapter9SymmetryLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter9SymmetryLabProps) {
  const [mode, setMode] = useState<Ch9Mode>('mirror-lines');
  const [shapeId, setShapeId] = useState<string>('square');
  const [showAxes, setShowAxes] = useState<boolean>(true);
  const [leftCells, setLeftCells] = useState<Set<string>>(() => new Set(INITIAL_MIRROR_CELLS));
  const [rotationDeg, setRotationDeg] = useState<number>(0);

  useEffect(() => {
    onModeExplored(mode);
  }, [mode, onModeExplored]);

  const shape = SYMMETRY_SHAPES.find((s) => s.id === shapeId) ?? SYMMETRY_SHAPES[1];
  const isMatchAngle = rotationDeg % shape.smallestAngle === 0;

  const toggleLeftCell = (r: number, c: number) => {
    const key = `${r},${c}`;
    setLeftCells((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chapter 9 Interactive Lab modes"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl"
        >
          {[
            { id: 'mirror-lines' as Ch9Mode, label: '1. Lines of Symmetry' },
            { id: 'dot-reflect' as Ch9Mode, label: '2. Mirror Grid Painter' },
            { id: 'rotational-wheel' as Ch9Mode, label: '3. Rotational Turn Studio' },
          ].map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-navy-900 text-white font-semibold'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            onAskTutorWithContext(
              'Chapter 9 Interactive Symmetry Lab',
              mode === 'mirror-lines'
                ? `Inspecting lines of symmetry of ${shape.name} (${shape.mirrorAngles.length} lines).`
                : mode === 'dot-reflect'
                  ? `Creating mirror-symmetric patterns across a vertical mirror axis (${leftCells.size} painted cells on each side).`
                  : `Testing rotational symmetry of ${shape.name} at ${rotationDeg}° (order ${shape.rotationalOrder}).`
            )
          }
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Lab</span>
        </button>
      </div>

      {/* Mode 1: Lines of Symmetry */}
      {mode === 'mirror-lines' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface flex items-center justify-center min-h-[280px]">
            <svg viewBox="0 0 320 250" className="w-full max-w-[320px] h-auto">
              <polygon
                points={shape.points}
                fill="rgba(11,42,134,0.10)"
                stroke="#0b2a86"
                strokeWidth="2.8"
              />
              {showAxes &&
                shape.mirrorAngles.map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const len = 108;
                  const cx = 160;
                  const cy = 125;
                  return (
                    <line
                      key={deg}
                      x1={(cx - len * Math.cos(rad)).toFixed(1)}
                      y1={(cy - len * Math.sin(rad)).toFixed(1)}
                      x2={(cx + len * Math.cos(rad)).toFixed(1)}
                      y2={(cy + len * Math.sin(rad)).toFixed(1)}
                      stroke="#fbb90b"
                      strokeWidth="2.2"
                      strokeDasharray="6 4"
                    />
                  );
                })}
              <circle cx="160" cy="125" r="3.5" fill="#0b2a86" />
            </svg>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <p className="text-xs font-semibold text-navy-900">Choose a Polygon</p>
            <div className="grid grid-cols-1 gap-2">
              {SYMMETRY_SHAPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setShapeId(s.id)}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold flex items-center justify-between cursor-pointer ${
                    shape.id === s.id
                      ? 'bg-navy-900 border-navy-900 text-white'
                      : 'bg-white border-slate-200 text-navy-900 hover:border-navy-900'
                  }`}
                >
                  <span>{s.name}</span>
                  <span className="font-mono text-[11px] opacity-90">
                    {s.mirrorAngles.length} {s.mirrorAngles.length === 1 ? 'line' : 'lines'}
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowAxes((v) => !v)}
              className="w-full px-3.5 py-2 text-xs font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              {showAxes ? 'Hide Mirror Lines' : 'Show All Lines of Symmetry'}
            </button>

            <p className="text-xs text-slate-600 leading-relaxed bg-gold-50 border border-gold-500/30 rounded-xl p-3.5">
              {shape.note}
            </p>
          </div>
        </div>
      )}

      {/* Mode 2: Interactive Mirror Grid Painter */}
      {mode === 'dot-reflect' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-navy-900">
                Paint on the Left Half — Watch Instant Reflection on the Right
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Every navy square at distance d left of the gold mirror axis reflects to an exact gold twin at distance d right of the axis.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLeftCells(new Set())}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-navy-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Pattern</span>
            </button>
          </div>

          <div className="flex items-center justify-center overflow-x-auto py-2">
            <div className="inline-flex items-stretch gap-3">
              {/* Left editable 6x4 half */}
              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: 6 }, (_, r) =>
                  Array.from({ length: 4 }, (_, c) => {
                    const key = `${r},${c}`;
                    const active = leftCells.has(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleLeftCell(r, c)}
                        aria-label={`Left grid row ${r + 1} col ${c + 1}`}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-md border-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-navy-900 border-navy-900'
                            : 'bg-white border-slate-200 hover:border-navy-700'
                        }`}
                      />
                    );
                  })
                )}
              </div>

              {/* Vertical Mirror Axis */}
              <div
                aria-hidden="true"
                className="w-1 bg-gold-500 rounded-full self-stretch"
              />

              {/* Right reflected 6x4 half */}
              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: 6 }, (_, r) =>
                  Array.from({ length: 4 }, (_, c) => {
                    const mirroredCol = 3 - c;
                    const active = leftCells.has(`${r},${mirroredCol}`);
                    return (
                      <div
                        key={`m-${r}-${c}`}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-md border-2 transition-colors ${
                          active
                            ? 'bg-gold-400 border-navy-900'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      />
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Rotational Symmetry Turn Studio */}
      {mode === 'rotational-wheel' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface flex items-center justify-center min-h-[280px]">
            <svg viewBox="0 0 320 250" className="w-full max-w-[320px] h-auto">
              {/* Ghost original outline */}
              <polygon
                points={shape.points}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              {/* Rotated live shape */}
              <g transform={`rotate(${rotationDeg} 160 125)`}>
                <polygon
                  points={shape.points}
                  fill={isMatchAngle ? 'rgba(251,185,11,0.32)' : 'rgba(11,42,134,0.12)'}
                  stroke="#0b2a86"
                  strokeWidth="2.8"
                />
                {/* Orientation tracking dot */}
                <circle cx="160" cy="68" r="5" fill="#fbb90b" stroke="#0b2a86" strokeWidth="1.5" />
              </g>
              <circle cx="160" cy="125" r="4" fill="#0b2a86" />
            </svg>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap gap-1.5">
              {SYMMETRY_SHAPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setShapeId(s.id);
                    setRotationDeg(0);
                  }}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                    shape.id === s.id
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {s.name.split(' ')[0]}
                </button>
              ))}
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-navy-900 mb-1.5">
                <label htmlFor="rot-angle-slider">Rotation Angle</label>
                <span className="font-mono tabular-nums">{rotationDeg}°</span>
              </div>
              <input
                id="rot-angle-slider"
                type="range"
                min={0}
                max={360}
                step={15}
                value={rotationDeg}
                onChange={(e) => setRotationDeg(Number(e.target.value))}
                className="w-full accent-navy-900"
              />
            </div>

            <div
              className={`rounded-xl border p-4 text-xs space-y-1.5 ${
                isMatchAngle
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <p className="font-semibold">
                {isMatchAngle
                  ? `Exact Match at ${rotationDeg}°! The rotated shape coincides completely with its outline.`
                  : `At ${rotationDeg}°, the shape does not match its original outline yet.`}
              </p>
              <p className="font-mono">
                Smallest Angle: {shape.smallestAngle}° · Rotational Order: {shape.rotationalOrder}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
