/**
 * GateSVG.jsx
 * Simbolo SVG de una compuerta logica segun el estandar IEEE/ANSI.
 * Soporta: AND, OR, XOR, NAND, NOR, XNOR
 * [R4] Observar graficamente el circuito con simbolos representativos.
 */

import { GATE_COLORS } from "../constants/gates";
import { GW, GH, BUBBLE_R, STUB, hasBubble, baseType } from "../constants/layout";

export default function GateSVG({ type, cx, cy }) {
  const col    = GATE_COLORS[type];
  const lx     = cx - GW / 2;
  const rx     = cx + GW / 2;
  const ry     = GH / 2;
  const base   = baseType(type);
  const bubble = hasBubble(type);

  let body, extra;

  if (base === "AND") {
    body = `M${lx},${cy - ry} L${cx},${cy - ry} A${ry},${ry} 0 0 1 ${cx},${cy + ry} L${lx},${cy + ry} Z`;
  } else if (base === "OR") {
    const c = GW * 0.35;
    body = `M${lx},${cy - ry} Q${cx - c},${cy - ry} ${rx},${cy} Q${cx - c},${cy + ry} ${lx},${cy + ry} Q${lx + GW * 0.22},${cy} ${lx},${cy - ry} Z`;
  } else {
    // XOR: cuerpo OR con linea curva adicional
    const xs = 10;
    const c  = GW * 0.35;
    body  = `M${lx + xs},${cy - ry} Q${cx - c + xs},${cy - ry} ${rx},${cy} Q${cx - c + xs},${cy + ry} ${lx + xs},${cy + ry} Q${lx + xs + GW * 0.22},${cy} ${lx + xs},${cy - ry} Z`;
    extra = `M${lx},${cy - ry} Q${lx + GW * 0.22},${cy} ${lx},${cy + ry}`;
  }

  const outX = bubble ? rx + BUBBLE_R * 2 : rx;

  return (
    <g>
      {/* Cuerpo de la compuerta */}
      <path d={body} fill={col + "15"} stroke={col} strokeWidth={2} strokeLinejoin="round" />

      {/* Linea extra del XOR */}
      {extra && <path d={extra} fill="none" stroke={col} strokeWidth={2} />}

      {/* Burbuja de negacion (NAND, NOR, XNOR) */}
      {bubble && (
        <circle cx={rx + BUBBLE_R} cy={cy} r={BUBBLE_R} fill="none" stroke={col} strokeWidth={2} />
      )}

      {/* Stubs de entrada */}
      <line x1={lx - STUB} y1={cy - ry / 2} x2={lx} y2={cy - ry / 2}
        stroke={col} strokeWidth={1.5} opacity={0.5} />
      <line x1={lx - STUB} y1={cy + ry / 2} x2={lx} y2={cy + ry / 2}
        stroke={col} strokeWidth={1.5} opacity={0.5} />

      {/* Stub de salida */}
      <line x1={outX} y1={cy} x2={outX + STUB} y2={cy}
        stroke={col} strokeWidth={1.5} opacity={0.5} />

      {/* Etiqueta del tipo */}
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={8}
        fill={col} fontFamily="monospace" fontWeight="bold">
        {type}
      </text>
    </g>
  );
}
