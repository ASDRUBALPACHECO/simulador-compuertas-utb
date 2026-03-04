/**
 * PartialResults.jsx
 * Barra inferior con resultados parciales de cada compuerta y resultado total.
 * [R4] Obtener resultados parciales y resultado total del circuito.
 */

import { GATE_COLORS }  from "../constants/gates";
import { SR_COLOR }     from "../constants/layout";
import "../styles/PartialResults.css";

export default function PartialResults({
  numLevels,
  gateTypes,
  computation,
  finalOutput,
  srOn,
  srTarget,
}) {
  const fc = finalOutput === 1 ? "#00ff88" : "#ff4444";

  const isGateTarget = (si, g) =>
    srOn && srTarget?.kind === "gate" && srTarget.level === si && srTarget.gate === g;

  return (
    <div className="partial-results">
      <div className="partial-results-title">
        RESULTADOS PARCIALES - SALIDA DE CADA COMPUERTA (VERDE = 1 - ROJO = 0)
      </div>

      <div className="partial-results-row">
        {Array.from({ length: numLevels }, (_, si) => {
          const visLevel = numLevels - si;
          const results  = computation[si + 1];
          const gType    = gateTypes[si];
          const col      = GATE_COLORS[gType];

          return (
            <div key={si} className="partial-level">
              <div
                className="partial-level-header"
                style={{ color: col, borderBottom: `1px solid ${col}22` }}
              >
                NIVEL {visLevel} - {gType}
              </div>
              <div className="partial-gate-row">
                {results.map((r, g) => {
                  const rc  = r ? "#00ff88" : "#ff4444";
                  const isT = isGateTarget(si, g);
                  return (
                    <div
                      key={g}
                      className="partial-gate-card"
                      style={{
                        background: isT ? "#180828" : r ? "#002200" : "#220000",
                        border:     `1px solid ${isT ? SR_COLOR + "44" : rc + "30"}`,
                      }}
                    >
                      <span
                        className="partial-gate-id"
                        style={{ color: isT ? SR_COLOR + "88" : "#335533" }}
                      >
                        U{si * 10 + g + 1}
                      </span>
                      {isT ? (
                        <span className="partial-gate-ff" style={{ color: SR_COLOR }}>FF</span>
                      ) : (
                        <div
                          className="partial-gate-led"
                          style={{ background: rc, boxShadow: `0 0 5px ${rc}` }}
                        />
                      )}
                      <span className="partial-gate-val" style={{ color: rc }}>{r}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Resultado total */}
        <div
          className="partial-total"
          style={{
            background: finalOutput === 1 ? "#002800" : "#280000",
            border:     `2px solid ${fc}`,
            boxShadow:  `0 0 14px ${fc}33`,
          }}
        >
          <div
            className="partial-total-led"
            style={{ background: fc, boxShadow: `0 0 10px ${fc}` }}
          />
          <div>
            <div className="partial-total-label">RESULTADO TOTAL</div>
            <div className="partial-total-value" style={{ color: fc }}>{finalOutput}</div>
          </div>
          <div className="partial-total-state" style={{ color: fc }}>
            {finalOutput === 1 ? "SENAL ALTA" : "SENAL BAJA"}
          </div>
        </div>
      </div>
    </div>
  );
}
