import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

type Ch6Mode = 'grid-painter' | 'rect-explorer' | 'triangle-halver';

interface Chapter6PerimeterAreaLabProps {
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

const GRID_ROWS = 6;
const GRID_COLS = 8;

const DEFAULT_TILES = new Set([
  '1,2',
  '1,3',
  '1,4',
  '1,5',
  '2,2',
  '2,3',
  '2,4',
  '2,5',
  '3,2',
  '3,3',
  '3,4',
  '3,5',
]);

function computeGridPerimeter(tiles: Set<string>): number {
  let perimeter = 0;
  for (const key of tiles) {
    const [r, c] = key.split(',').map(Number);
    const neighbors = [
      `${r - 1},${c}`,
      `${r + 1},${c}`,
      `${r},${c - 1}`,
      `${r},${c + 1}`,
    ];
    for (const n of neighbors) {
      if (!tiles.has(n)) perimeter += 1;
    }
  }
  return perimeter;
}

export function Chapter6PerimeterAreaLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter6PerimeterAreaLabProps) {
  const [mode, setMode] = useState<Ch6Mode>('grid-painter');
  const [tiles, setTiles] = useState<Set<string>>(() => new Set(DEFAULT_TILES));
  const [rectL, setRectL] = useState<number>(7);
  const [rectB, setRectB] = useState<number>(4);
  const [triBase, setTriBase] = useState<number>(8);
  const [triHeight, setTriHeight] = useState<number>(5);

  useEffect(() => {
    onModeExplored(mode);
  }, [mode, onModeExplored]);

  const gridArea = tiles.size;
  const gridPerimeter = useMemo(() => computeGridPerimeter(tiles), [tiles]);

  const toggleTile = (r: number, c: number) => {
    const key = `${r},${c}`;
    setTiles((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const applyPreset = (preset: 'square-3x3' | 'strip-5x1' | 'l-shape') => {
    if (preset === 'square-3x3') {
      const s = new Set<string>();
      for (let r = 1; r <= 3; r++) for (let c = 2; c <= 4; c++) s.add(`${r},${c}`);
      setTiles(s);
    } else if (preset === 'strip-5x1') {
      const s = new Set<string>();
      for (let c = 1; c <= 5; c++) s.add(`2,${c}`);
      setTiles(s);
    } else {
      setTiles(new Set(['1,2', '2,2', '3,2', '4,2', '4,3', '4,4', '4,5']));
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chapter 6 Interactive Lab modes"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl"
        >
          {[
            { id: 'grid-painter' as Ch6Mode, label: '1. Blueprint Tile Painter' },
            { id: 'rect-explorer' as Ch6Mode, label: '2. Rectangle & Square Studio' },
            { id: 'triangle-halver' as Ch6Mode, label: '3. Triangle Halving Proof' },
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
              'Chapter 6 Interactive Maths Lab',
              mode === 'grid-painter'
                ? `Exploring unit-square tile shape with Area = ${gridArea} sq units and Perimeter = ${gridPerimeter} units.`
                : mode === 'rect-explorer'
                  ? `Exploring rectangle of length ${rectL} cm and breadth ${rectB} cm (Perimeter = ${2 * (rectL + rectB)}, Area = ${rectL * rectB}).`
                  : `Exploring right-angled triangle halving inside a ${triBase} × ${triHeight} rectangle (Triangle area = ${(triBase * triHeight) / 2}).`
            )
          }
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Lab</span>
        </button>
      </div>

      {/* Mode 1: Blueprint Tile Painter */}
      {mode === 'grid-painter' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-navy-900">
                Click any 1 × 1 unit square to add or remove tiles
              </p>
              <button
                type="button"
                onClick={() => setTiles(new Set())}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-navy-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Grid</span>
              </button>
            </div>

            <div className="grid grid-cols-8 gap-1.5 max-w-md mx-auto">
              {Array.from({ length: GRID_ROWS }, (_, r) =>
                Array.from({ length: GRID_COLS }, (_, c) => {
                  const key = `${r},${c}`;
                  const active = tiles.has(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleTile(r, c)}
                      aria-label={`Row ${r + 1} Column ${c + 1} ${active ? 'filled' : 'empty'}`}
                      className={`aspect-square rounded-md border-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-navy-900 border-gold-400 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-navy-700/40'
                      }`}
                    />
                  );
                })
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => applyPreset('square-3x3')}
                className="px-3 py-1.5 text-xs font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                3×3 Square (P=12, A=9)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('strip-5x1')}
                className="px-3 py-1.5 text-xs font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                5×1 Strip (P=12, A=5)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('l-shape')}
                className="px-3 py-1.5 text-xs font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                L-Shape (P=16, A=7)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-navy-700">Live Blueprint Readout</p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy-900">
                Perimeter vs. Area Side by Side
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-navy-50 border border-navy-900/15 rounded-xl p-4">
                <p className="text-xs text-slate-600">Area (Enclosed Surface)</p>
                <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-navy-900">
                  {gridArea} <span className="text-xs font-normal">sq units</span>
                </p>
              </div>
              <div className="bg-gold-50 border border-gold-500/35 rounded-xl p-4">
                <p className="text-xs text-slate-700">Perimeter (Outer Edges)</p>
                <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-navy-900">
                  {gridPerimeter} <span className="text-xs font-normal">units</span>
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed space-y-1.5">
              <p className="font-semibold text-navy-900">Try This Discovery:</p>
              <p>
                Click <span className="font-semibold">3×3 Square</span> and then{' '}
                <span className="font-semibold">5×1 Strip</span>. Notice both have the EXACT same
                perimeter (12 units), yet the compact square encloses almost double the area (9 vs 5
                sq units)!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Rectangle & Square Studio */}
      {mode === 'rect-explorer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface flex items-center justify-center min-h-[300px]">
            <svg
              viewBox="0 0 380 250"
              className="w-full max-w-[380px] h-auto"
              role="img"
              aria-label={`Rectangle ${rectL} cm by ${rectB} cm`}
            >
              {(() => {
                const cell = 24;
                const w = rectL * cell;
                const h = rectB * cell;
                const ox = (380 - w) / 2;
                const oy = (220 - h) / 2;
                return (
                  <g>
                    <rect
                      x={ox}
                      y={oy}
                      width={w}
                      height={h}
                      fill="rgba(11,42,134,0.08)"
                      stroke="#0b2a86"
                      strokeWidth="3"
                    />
                    {Array.from({ length: rectL - 1 }, (_, i) => (
                      <line
                        key={`v-${i}`}
                        x1={ox + (i + 1) * cell}
                        y1={oy}
                        x2={ox + (i + 1) * cell}
                        y2={oy + h}
                        stroke="rgba(11,42,134,0.22)"
                        strokeWidth="1"
                      />
                    ))}
                    {Array.from({ length: rectB - 1 }, (_, i) => (
                      <line
                        key={`h-${i}`}
                        x1={ox}
                        y1={oy + (i + 1) * cell}
                        x2={ox + w}
                        y2={oy + (i + 1) * cell}
                        stroke="rgba(11,42,134,0.22)"
                        strokeWidth="1"
                      />
                    ))}
                    <text
                      x={ox + w / 2}
                      y={oy + h + 22}
                      textAnchor="middle"
                      className="fill-navy-900 font-mono text-[13px] font-bold"
                    >
                      Length = {rectL} cm
                    </text>
                    <text
                      x={ox - 10}
                      y={oy + h / 2 + 4}
                      textAnchor="end"
                      className="fill-navy-900 font-mono text-[13px] font-bold"
                    >
                      {rectB} cm
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-navy-900 mb-1.5">
                  <label htmlFor="rect-l-slider">Length (l)</label>
                  <span className="font-mono tabular-nums">{rectL} cm</span>
                </div>
                <input
                  id="rect-l-slider"
                  type="range"
                  min={1}
                  max={10}
                  value={rectL}
                  onChange={(e) => setRectL(Number(e.target.value))}
                  className="w-full accent-navy-900"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-navy-900 mb-1.5">
                  <label htmlFor="rect-b-slider">Breadth (b)</label>
                  <span className="font-mono tabular-nums">{rectB} cm</span>
                </div>
                <input
                  id="rect-b-slider"
                  type="range"
                  min={1}
                  max={8}
                  value={rectB}
                  onChange={(e) => setRectB(Number(e.target.value))}
                  className="w-full accent-navy-900"
                />
              </div>
            </div>

            <div className="space-y-2.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl p-4 text-navy-900">
              <p>
                Shape:{' '}
                <span className="font-bold">
                  {rectL === rectB ? 'Square (all sides equal!)' : 'Rectangle'}
                </span>
              </p>
              <p>
                Perimeter = 2 × ({rectL} + {rectB}) ={' '}
                <span className="font-bold text-gold-600">{2 * (rectL + rectB)} cm</span>
              </p>
              <p>
                Area = {rectL} × {rectB} ={' '}
                <span className="font-bold text-emerald-700">{rectL * rectB} sq cm</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Right-Angled Triangle Halving Proof */}
      {mode === 'triangle-halver' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface flex items-center justify-center min-h-[300px]">
            <svg
              viewBox="0 0 380 250"
              className="w-full max-w-[380px] h-auto"
              role="img"
              aria-label={`Right triangle with base ${triBase} and height ${triHeight} inside enclosing rectangle`}
            >
              {(() => {
                const cell = 24;
                const w = triBase * cell;
                const h = triHeight * cell;
                const ox = (380 - w) / 2;
                const oy = (220 - h) / 2;
                return (
                  <g>
                    <rect
                      x={ox}
                      y={oy}
                      width={w}
                      height={h}
                      fill="rgba(11,42,134,0.05)"
                      stroke="#0b2a86"
                      strokeWidth="1.5"
                      strokeDasharray="5 4"
                    />
                    <polygon
                      points={`${ox},${oy + h} ${ox + w},${oy + h} ${ox + w},${oy}`}
                      fill="rgba(251,185,11,0.35)"
                      stroke="#0b2a86"
                      strokeWidth="2.5"
                    />
                    <rect
                      x={ox + w - 14}
                      y={oy + h - 14}
                      width={14}
                      height={14}
                      fill="none"
                      stroke="#0b2a86"
                      strokeWidth="1.5"
                    />
                    <text
                      x={ox + w / 2}
                      y={oy + h + 22}
                      textAnchor="middle"
                      className="fill-navy-900 font-mono text-[13px] font-bold"
                    >
                      Base = {triBase} cm
                    </text>
                    <text
                      x={ox + w + 10}
                      y={oy + h / 2 + 4}
                      textAnchor="start"
                      className="fill-navy-900 font-mono text-[13px] font-bold"
                    >
                      {triHeight} cm
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-navy-900 mb-1.5">
                  <label htmlFor="tri-b-slider">Triangle Base (b)</label>
                  <span className="font-mono tabular-nums">{triBase} cm</span>
                </div>
                <input
                  id="tri-b-slider"
                  type="range"
                  min={2}
                  max={10}
                  value={triBase}
                  onChange={(e) => setTriBase(Number(e.target.value))}
                  className="w-full accent-navy-900"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-navy-900 mb-1.5">
                  <label htmlFor="tri-h-slider">Triangle Height (h)</label>
                  <span className="font-mono tabular-nums">{triHeight} cm</span>
                </div>
                <input
                  id="tri-h-slider"
                  type="range"
                  min={2}
                  max={8}
                  value={triHeight}
                  onChange={(e) => setTriHeight(Number(e.target.value))}
                  className="w-full accent-navy-900"
                />
              </div>
            </div>

            <div className="space-y-2 text-xs font-mono bg-gold-50 border border-gold-500/35 rounded-xl p-4 text-navy-900">
              <p>
                Enclosing Rectangle = {triBase} × {triHeight} ={' '}
                <span className="font-bold">{triBase * triHeight} sq cm</span>
              </p>
              <p>
                Shaded Triangle = ({triBase} × {triHeight}) ÷ 2 ={' '}
                <span className="font-bold text-emerald-700">
                  {(triBase * triHeight) / 2} sq cm
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
