/**
 * LevelControl.jsx
 * Control de cantidad de niveles del circuito.
 * [R4] Elegir la cantidad de niveles que tiene el circuito.
 * [R2] N de compuertas por nivel = 2^(nivel-1)
 */

import { MAX_LEVELS, MIN_LEVELS } from "../../constants/layout";
import "../../styles/Sidebar.css";

export default function LevelControl({ numLevels, setNumLevels }) {
  const numInputs = 1 << numLevels;

  return (
    <div className="panel">
      <span className="panel-label">NIVELES DEL CIRCUITO</span>

      <div className="level-control-row">
        <button
          className="level-btn"
          onClick={() => setNumLevels((n) => Math.max(n - 1, MIN_LEVELS))}
          disabled={numLevels <= MIN_LEVELS}
        >
          -
        </button>

        <div className="level-display">
          <span className="level-number">{numLevels}</span>
          <span className="level-sub">niveles</span>
        </div>

        <button
          className="level-btn"
          onClick={() => setNumLevels((n) => Math.min(n + 1, MAX_LEVELS))}
          disabled={numLevels >= MAX_LEVELS}
        >
          +
        </button>
      </div>

      <div className="level-info">
        <span className="level-info-value">{numInputs}</span> entradas - {" "}
        <span className="level-info-value">{numInputs - 1}</span> compuertas
        <br />
        <span className="level-info-formula">
          N compuertas/nivel = 2^(nivel-1) | Max: {MAX_LEVELS} niveles
        </span>
      </div>
    </div>
  );
}
