/**
 * Indicators.jsx
 * Componentes visuales de indicacion sobre el canvas SVG.
 *
 * Led      - Indicador luminoso rojo (0) / verde (1) en salida de compuerta.
 * FfBadge  - Insignia del Flip-Flop SR sobre un nodo del circuito.
 *
 * [R4] Resultados parciales con luces verdes (1) y rojas (0).
 * [R5] Visualizacion del FF sobre el nodo seleccionado.
 */

import { SR_COLOR } from "../constants/layout";

export function Led({ cx, cy, val, r = 5 }) {
  const color = val === 1 ? "#00ff88" : "#ff4444";
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill={color}
      style={{ filter: `drop-shadow(0 0 ${r + 1}px ${color})` }}
    />
  );
}

export function FfBadge({ cx, cy, Q }) {
  const qColor = Q === 1 ? "#00ff88" : "#ff4444";
  return (
    <g>
      {/* Circulo del badge */}
      <circle
        cx={cx} cy={cy} r={10}
        fill="#180828"
        stroke={SR_COLOR}
        strokeWidth={2}
        style={{ filter: `drop-shadow(0 0 7px ${SR_COLOR}88)` }}
      />
      {/* Texto FF */}
      <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize={7.5}
        fill={SR_COLOR} fontFamily="monospace" fontWeight="bold">
        FF
      </text>
      {/* Indicador Q */}
      <circle cx={cx} cy={cy + 20} r={4} fill={qColor}
        style={{ filter: `drop-shadow(0 0 4px ${qColor})` }} />
      <text x={cx} y={cy + 32} textAnchor="middle" fontSize={6}
        fill={SR_COLOR} fontFamily="monospace">
        Q={Q}
      </text>
    </g>
  );
}
