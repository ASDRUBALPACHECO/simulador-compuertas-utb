/**
 * CircuitCanvas.jsx
 * Canvas SVG principal. Renderiza el circuito completo:
 *   - Cables con colores segun valor logico
 *   - Simbolos de compuertas
 *   - LEDs de salida
 *   - Nodos de entrada
 *   - Nodo de resultado final
 *
 * [R4] Observar graficamente el circuito armado con simbolos de cada compuerta.
 */

import GateSVG             from "./GateSVG";
import { Led, FfBadge }    from "./Indicators";
import {
  STUB, GH, SR_COLOR,
  hasBubble,
  getSvgDimensions,
  yInput, yGate,
  xGateCenter, gateOutX, gateInX,
  wireColor,
  INPUT_X,
} from "../constants/layout";
import { GATE_COLORS }     from "../constants/gates";
import "../styles/Canvas.css";

export default function CircuitCanvas({
  numLevels,
  numInputs,
  gateTypes,
  computation,
  finalOutput,
  srOn,
  srTarget,
  srQ,
  pickMode,
  onInputClick,
  onGateOutputClick,
}) {
  const { innerH, svgH, svgW } = getSvgDimensions(numLevels, numInputs);

  // Helpers locales que usan innerH / numInputs capturados
  const yI   = (i)    => yInput(i, innerH, numInputs);
  const yG   = (si,g) => yGate(si, g, innerH, numInputs);
  const xGC  = (si)   => xGateCenter(si);
  const gOX  = (si)   => gateOutX(si, gateTypes);
  const gIX  = (si)   => gateInX(si);
  const wCol = (v)    => wireColor(v);

  const isInputTarget = (i)    => srOn && srTarget?.kind === "input" && srTarget.idx === i;
  const isGateTarget  = (si,g) => srOn && srTarget?.kind === "gate"  && srTarget.level === si && srTarget.gate === g;

  // ── Construir cables ──────────────────────────────────────────
  const wires = [];
  for (let si = 0; si < numLevels; si++) {
    const numG = 1 << (numLevels - 1 - si);
    for (let g = 0; g < numG; g++) {
      let ax, ay, bx, by, va, vb;
      if (si === 0) {
        ax = INPUT_X + 4;   ay = yI(g * 2);
        bx = INPUT_X + 4;   by = yI(g * 2 + 1);
        va = computation[0][g * 2];
        vb = computation[0][g * 2 + 1];
      } else {
        ax = gOX(si - 1);   ay = yG(si - 1, g * 2);
        bx = gOX(si - 1);   by = yG(si - 1, g * 2 + 1);
        va = computation[si][g * 2];
        vb = computation[si][g * 2 + 1];
      }
      const tx  = gIX(si);
      const tay = yG(si, g) - GH / 4;
      const tby = yG(si, g) + GH / 4;
      const mxa = (ax + tx) / 2;
      const mxb = (bx + tx) / 2;

      wires.push(
        <path key={`wa${si}_${g}`}
          d={`M${ax},${ay} C${mxa},${ay} ${mxa},${tay} ${tx},${tay}`}
          fill="none" stroke={wCol(va)} strokeWidth={1.8} opacity={0.9} />,
        <path key={`wb${si}_${g}`}
          d={`M${bx},${by} C${mxb},${by} ${mxb},${tby} ${tx},${tby}`}
          fill="none" stroke={wCol(vb)} strokeWidth={1.8} opacity={0.9} />
      );
    }
  }

  const lastOutX  = gOX(numLevels - 1);
  const lastOutY  = yG(numLevels - 1, 0);
  const resX      = lastOutX + 34;
  const fc        = finalOutput === 1 ? "#00ff88" : "#ff4444";

  return (
    <div className="canvas-wrapper">
      <svg width={svgW} height={svgH} style={{ display: "block", minWidth: svgW }}>
        <defs>
          <pattern id="pcb" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="0.5" fill="#182218" />
          </pattern>
        </defs>
        <rect width={svgW} height={svgH} fill="url(#pcb)" />

        {/* Etiquetas de nivel */}
        {Array.from({ length: numLevels }, (_, si) => (
          <text key={si} x={xGC(si)} y={14} textAnchor="middle"
            fontSize={7.5} fill={GATE_COLORS[gateTypes[si]] + "60"} fontFamily="monospace">
            NIVEL {numLevels - si} - {gateTypes[si]} - {1 << (numLevels - 1 - si)} comp.
          </text>
        ))}

        {/* Cables */}
        {wires}

        {/* Simbolos de compuertas */}
        {Array.from({ length: numLevels }, (_, si) =>
          Array.from({ length: 1 << (numLevels - 1 - si) }, (_, g) => (
            <GateSVG
              key={`g${si}_${g}`}
              type={gateTypes[si]}
              cx={xGC(si)}
              cy={yG(si, g)}
            />
          ))
        )}

        {/* LEDs de salida de compuertas */}
        {Array.from({ length: numLevels }, (_, si) =>
          Array.from({ length: 1 << (numLevels - 1 - si) }, (_, g) => {
            const v   = computation[si + 1][g];
            const ox  = gOX(si);
            const oy  = yG(si, g);
            const isT = isGateTarget(si, g);
            return (
              <g
                key={`out${si}_${g}`}
                style={{ cursor: pickMode ? "crosshair" : "default" }}
                onClick={() => onGateOutputClick(si, g)}
              >
                {pickMode && (
                  <circle cx={ox} cy={oy} r={13} fill="none"
                    stroke={SR_COLOR} strokeWidth={1.5}
                    strokeDasharray="3,3" opacity={0.5} />
                )}
                {isT
                  ? <FfBadge cx={ox} cy={oy} Q={srQ} />
                  : <Led cx={ox} cy={oy} val={v} r={5} />
                }
              </g>
            );
          })
        )}

        {/* Nodos de entrada */}
        {Array.from({ length: numInputs }, (_, i) => {
          const iy  = yI(i);
          const val = computation[0][i];
          const c   = val ? "#00ff88" : "#ff4444";
          const isT = isInputTarget(i);
          return (
            <g
              key={`inp${i}`}
              style={{ cursor: pickMode ? "crosshair" : "pointer" }}
              onClick={() => onInputClick(i)}
            >
              {pickMode && (
                <circle cx={INPUT_X - 14} cy={iy} r={12} fill="none"
                  stroke={SR_COLOR} strokeWidth={1.5}
                  strokeDasharray="3,3" opacity={0.5} />
              )}
              {isT ? (
                <FfBadge cx={INPUT_X - 14} cy={iy} Q={srQ} />
              ) : (
                <>
                  <circle cx={INPUT_X - 14} cy={iy} r={5} fill={c}
                    style={{ filter: `drop-shadow(0 0 4px ${c})` }} />
                  <line x1={INPUT_X - 9} y1={iy} x2={INPUT_X + 4} y2={iy}
                    stroke={c} strokeWidth={1.5} />
                  {numInputs <= 32 && (
                    <text x={INPUT_X - 14} y={iy - 8} textAnchor="middle"
                      fontSize={6} fill="#2a3a2a" fontFamily="monospace">
                      A{i}
                    </text>
                  )}
                </>
              )}
            </g>
          );
        })}

        {/* Resultado final */}
        <line x1={lastOutX} y1={lastOutY} x2={resX - 18} y2={lastOutY}
          stroke={wCol(finalOutput)} strokeWidth={2.5} />
        <circle cx={resX} cy={lastOutY} r={20}
          fill={finalOutput === 1 ? "#003300" : "#330000"}
          stroke={fc} strokeWidth={2.5}
          style={{ filter: `drop-shadow(0 0 14px ${fc})` }} />
        <text x={resX} y={lastOutY + 8} textAnchor="middle"
          fontSize={20} fill={fc} fontFamily="monospace" fontWeight="bold">
          {finalOutput}
        </text>
        <text x={resX} y={lastOutY - 26} textAnchor="middle"
          fontSize={7} fill="#3a5a3a" fontFamily="monospace">
          SALIDA
        </text>
      </svg>
    </div>
  );
}
