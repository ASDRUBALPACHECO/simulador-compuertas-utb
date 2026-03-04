/**
 * GateSelector.jsx
 * Selector del tipo de compuerta por nivel.
 * [R4] Seleccionar las compuertas predominantes en el nivel.
 */

import { GATE_LIST, GATE_COLORS } from "../../constants/gates";
import "../../styles/Sidebar.css";

export default function GateSelector({ numLevels, gateTypes, setGateTypes }) {
  const handleChange = (si, value) => {
    const updated = [...gateTypes];
    updated[si]   = value;
    setGateTypes(updated);
  };

  return (
    <div className="panel">
      <span className="panel-label">COMPUERTA POR NIVEL</span>

      <div className="gate-selector-list">
        {Array.from({ length: numLevels }, (_, si) => {
          const visLevel = numLevels - si;
          const gCount   = 1 << (numLevels - 1 - si);
          const gType    = gateTypes[si];
          const col      = GATE_COLORS[gType];

          return (
            <div
              key={si}
              className="gate-selector-row"
              style={{ borderColor: col + "30" }}
            >
              <div className="gate-selector-header">
                <span className="gate-selector-level" style={{ color: col }}>
                  Nivel {visLevel}
                </span>
                <span className="gate-selector-count">
                  2^{visLevel - 1} = {gCount} comp.
                </span>
                <div
                  className="gate-selector-dot"
                  style={{ background: col, boxShadow: `0 0 5px ${col}` }}
                />
              </div>

              <div className="gate-btn-group">
                {GATE_LIST.map((g) => {
                  const active = gType === g;
                  const gc     = GATE_COLORS[g];
                  return (
                    <button
                      key={g}
                      onClick={() => handleChange(si, g)}
                      className="gate-btn"
                      style={{
                        background:  active ? `${gc}22` : "#090f09",
                        color:       active ? gc : "#2a3a2a",
                        border:      `1px solid ${active ? gc : "#161e16"}`,
                        boxShadow:   active ? `0 0 6px ${gc}55` : "none",
                      }}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
