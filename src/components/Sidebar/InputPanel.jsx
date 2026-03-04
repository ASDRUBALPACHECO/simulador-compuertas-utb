/**
 * InputPanel.jsx
 * Panel de entradas principales del circuito.
 * [R4] Asignar y cambiar las entradas principales del arbol.
 */

import { SR_COLOR } from "../../constants/layout";
import "../../styles/Sidebar.css";

export default function InputPanel({
  numInputs,
  computation,
  inputs,
  setInputs,
  srOn,
  srTarget,
  pickMode,
  onInputClick,
}) {
  const isInputTarget = (i) =>
    srOn && srTarget?.kind === "input" && srTarget.idx === i;

  const setAll = (val) => {
    const u = [...inputs];
    for (let i = 0; i < numInputs; i++) u[i] = val;
    setInputs(u);
  };

  const setAlternating = () => {
    const u = [...inputs];
    for (let i = 0; i < numInputs; i++) u[i] = i % 2;
    setInputs(u);
  };

  const btnSize = numInputs > 32 ? 24 : numInputs > 16 ? 30 : 36;

  return (
    <div className="panel">
      <span className="panel-label">ENTRADAS - CLICK PARA CAMBIAR</span>

      <div className="input-grid">
        {Array.from({ length: numInputs }, (_, i) => {
          const val   = computation[0][i];
          const c     = val ? "#00ff88" : "#ff4444";
          const isT   = isInputTarget(i);

          return (
            <button
              key={i}
              onClick={() => onInputClick(i)}
              className="input-btn"
              style={{
                width:      btnSize,
                height:     btnSize,
                background: isT ? "#180a28" : val ? "#003000" : "#300000",
                outline:    isT ? `2px solid ${SR_COLOR}` : "none",
                boxShadow:  isT
                  ? `0 0 10px ${SR_COLOR}66`
                  : `inset 0 0 6px ${c}18`,
                cursor: pickMode ? "crosshair" : "pointer",
              }}
            >
              {isT ? (
                <span className="input-ff-label">FF</span>
              ) : (
                <>
                  <div
                    className="input-led"
                    style={{ background: c, boxShadow: `0 0 4px ${c}` }}
                  />
                  <span className="input-value" style={{ color: c, fontSize: numInputs > 32 ? 6 : 8 }}>
                    {val}
                  </span>
                  {numInputs <= 16 && (
                    <span className="input-name" style={{ color: val ? "#3a6a3a" : "#6a3a3a" }}>
                      A{i}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </div>

      {/* Accesos rapidos */}
      <div className="input-presets">
        <button className="preset-btn" onClick={() => setAll(1)}>TODOS 1</button>
        <button className="preset-btn" onClick={() => setAll(0)}>TODOS 0</button>
        <button className="preset-btn" onClick={setAlternating}>ALTERNAR</button>
      </div>
    </div>
  );
}
