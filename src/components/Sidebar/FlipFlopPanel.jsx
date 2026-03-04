/**
 * FlipFlopPanel.jsx
 * Panel de control del Flip-Flop SR.
 * [R5] BONUS: FF tipo SR colocable en cualquier entrada o salida del circuito.
 */

import { SR_COLOR } from "../../constants/layout";
import "../../styles/FlipFlop.css";

export default function FlipFlopPanel({
  srOn, setSrOn,
  srS, srR, srMem,
  srResult, srQ,
  toggleSR,
  srTarget, setSrTarget,
  pickMode, setPickMode,
  srTargetLabel,
}) {
  const stateColor =
    srResult.state === "SET"       ? "#00ff88" :
    srResult.state === "RESET"     ? "#ff4444" :
    srResult.state === "PROHIBIDO" ? "#ff3333" : "#9966cc";

  const stateBg =
    srResult.state === "SET"       ? "#002600" :
    srResult.state === "RESET"     ? "#260000" :
    srResult.state === "PROHIBIDO" ? "#330000" : "#1a102a";

  const handleToggle = () => {
    setSrOn((v) => !v);
    setPickMode(false);
    if (srOn) setSrTarget(null);
  };

  return (
    <div
      className="ff-panel"
      style={{
        border:     `2px solid ${srOn ? SR_COLOR + "88" : "#20204a"}`,
        boxShadow:  srOn ? `0 0 20px ${SR_COLOR}1a` : "none",
      }}
    >
      {/* Encabezado */}
      <div className="ff-header">
        <div>
          <span className="ff-title">SR FLIP-FLOP</span>
          <span className="ff-bonus">[BONUS R5]</span>
        </div>
        <button
          className="ff-toggle-btn"
          onClick={handleToggle}
          style={{
            background: srOn ? "#28105a" : "#0f0f18",
            color:      srOn ? SR_COLOR  : "#444",
            border:     `1px solid ${srOn ? SR_COLOR : "#2a2a3a"}`,
          }}
        >
          {srOn ? "ON" : "OFF"}
        </button>
      </div>

      {srOn && (
        <div className="ff-body">

          {/* Punto de insercion */}
          <div className="ff-attachment">
            <div className="ff-attachment-label">PUNTO DE INSERCION EN EL CIRCUITO</div>
            <div
              className="ff-target-display"
              style={{
                background: srTarget ? "#180828" : "#0d0d14",
                border:     `1px solid ${srTarget ? SR_COLOR + "44" : "#22223a"}`,
                color:      srTarget ? SR_COLOR : "#383858",
              }}
            >
              {srTarget ? (
                <>
                  {srTargetLabel()}
                  <br />
                  <span className="ff-target-sub">Q={srQ} - sobreescribe este nodo</span>
                </>
              ) : (
                "Sin nodo - el FF no afecta el circuito"
              )}
            </div>

            <div className="ff-attachment-actions">
              <button
                className="ff-select-btn"
                onClick={() => setPickMode((v) => !v)}
                style={{
                  background: pickMode ? "#28105a" : "#110818",
                  color:      pickMode ? "#fff"    : SR_COLOR,
                  border:     `1.5px solid ${pickMode ? SR_COLOR : SR_COLOR + "44"}`,
                  boxShadow:  pickMode ? `0 0 14px ${SR_COLOR}77` : "none",
                }}
              >
                {pickMode ? "CANCELAR" : "SELECCIONAR NODO"}
              </button>
              {srTarget && (
                <button className="ff-remove-btn" onClick={() => setSrTarget(null)}>
                  X
                </button>
              )}
            </div>

            {pickMode && (
              <div className="ff-pick-hint">
                Haz click en una <b>entrada</b> o en el <b>LED de salida</b> de cualquier compuerta
              </div>
            )}
          </div>

          {/* Entradas S y R */}
          <div className="ff-inputs">
            {[["S", "Set", srS, "#a855f7"], ["R", "Reset", srR, "#f87171"]].map(([key, name, val, col]) => (
              <div key={key} className="ff-input-group">
                <div className="ff-input-name">{name}</div>
                <button
                  className="ff-input-btn"
                  onClick={() => toggleSR(key)}
                  style={{
                    background: val ? `${col}22` : "#0e0e18",
                    color:      val ? col : "#3a3a4a",
                    border:     `2px solid ${val ? col : "#252535"}`,
                    boxShadow:  val ? `0 0 14px ${col}55` : "none",
                  }}
                >
                  {val}
                </button>
                <div className="ff-input-key" style={{ color: col }}>{key}</div>
              </div>
            ))}
          </div>

          {/* Salidas Q y Q inversa */}
          <div className="ff-outputs">
            {[["Q", srResult.Q, "#a855f7"], ["Qn", srResult.Qn, "#f87171"]].map(([lbl, val, col]) => (
              <div key={lbl} className="ff-output-card" style={{ border: `1px solid ${col}30` }}>
                <div className="ff-output-label">{lbl === "Qn" ? "Q inv" : lbl}</div>
                {val === "!" ? (
                  <div className="ff-output-error">!</div>
                ) : (
                  <>
                    <div
                      className="ff-output-led"
                      style={{
                        background: val ? "#00ff88" : "#ff4444",
                        boxShadow:  `0 0 7px ${val ? "#00ff88" : "#ff4444"}`,
                      }}
                    />
                    <div className="ff-output-value" style={{ color: col }}>{val}</div>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Estado actual */}
          <div
            className="ff-state"
            style={{ background: stateBg, border: `1px solid ${stateColor}55`, color: stateColor }}
          >
            {srResult.state === "PROHIBIDO" ? "ESTADO PROHIBIDO (S=R=1)"
             : srResult.state === "SET"      ? "SET activo - Q = 1"
             : srResult.state === "RESET"    ? "RESET activo - Q = 0"
             : `HOLD - Q memorizado = ${srMem}`}
          </div>

          {/* Tabla de verdad */}
          <div className="ff-truth-table">
            <div className="ff-truth-title">TABLA DE VERDAD SR:</div>
            {[
              ["0", "0", "Q prev", "Hold"],
              ["1", "0", "1",      "Set"],
              ["0", "1", "0",      "Reset"],
              ["1", "1", "!",      "Prohibido"],
            ].map(([s, r, q, st]) => (
              <div
                key={st}
                className="ff-truth-row"
                style={{ color: s === "1" && r === "1" ? "#ff4444" : "#447766" }}
              >
                <span>S={s}</span>
                <span>R={r}</span>
                <span>Q={q}</span>
                <span className="ff-truth-state">{st}</span>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}
