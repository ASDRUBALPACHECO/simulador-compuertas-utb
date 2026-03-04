/**
 * App.jsx
 * Componente raiz de la aplicacion.
 * Orquesta el estado global y conecta todos los subcomponentes.
 *
 * Taller #1 - Arquitectura del Computador
 * Profesor: Daniel Arias
 * Estudiante: Asdrubal Pacheco Rubio
 * Universidad Tecnologica de Bolivar - 2026
 */

import { useState, useEffect } from "react";

// Hooks personalizados
import { useCircuit } from "./hooks/useCircuit";
import { useSR }      from "./hooks/useSR";

// Componentes
import Header         from "./components/Header";
import Sidebar        from "./components/Sidebar/Sidebar";
import CircuitCanvas  from "./components/CircuitCanvas";
import PartialResults from "./components/PartialResults";

// Constantes
import { GATE_LIST }              from "./constants/gates";
import { MAX_LEVELS, MIN_LEVELS } from "./constants/layout";

// Estilos
import "./styles/index.css";
import "./styles/App.css";

export default function App() {

  // ── Estado del circuito ───────────────────────────────────────
  const [numLevels, setNumLevels] = useState(3);
  const [gateTypes, setGateTypes] = useState(
    () => Array.from({ length: MAX_LEVELS }, (_, i) => GATE_LIST[i % GATE_LIST.length])
  );
  const [inputs, setInputs] = useState(Array(64).fill(0));
  const numInputs = 1 << numLevels;

  // ── Estado del Flip-Flop SR ───────────────────────────────────
  const [srOn,     setSrOn]     = useState(false);
  const [srTarget, setSrTarget] = useState(null);
  const [pickMode, setPickMode] = useState(false);

  const { srS, srR, srMem, srResult, srQ, toggleSR } = useSR();

  // Limpiar target del FF si queda fuera de rango al cambiar niveles
  useEffect(() => {
    if (!srTarget) return;
    if (srTarget.kind === "input" && srTarget.idx   >= numInputs)  setSrTarget(null);
    if (srTarget.kind === "gate"  && srTarget.level >= numLevels)  setSrTarget(null);
  }, [numLevels]);

  // ── Calculo del circuito ──────────────────────────────────────
  const { computation, finalOutput } = useCircuit({
    numLevels,
    gateTypes,
    inputs,
    srOn,
    srTarget,
    srQ,
  });

  // ── Handlers de click ─────────────────────────────────────────
  const clickInput = (i) => {
    if (pickMode) {
      setSrTarget({ kind: "input", idx: i });
      setPickMode(false);
      return;
    }
    const updated = [...inputs];
    updated[i] ^= 1;
    setInputs(updated);
  };

  const clickGateOutput = (si, g) => {
    if (pickMode) {
      setSrTarget({ kind: "gate", level: si, gate: g });
      setPickMode(false);
    }
  };

  // ── Etiqueta del nodo donde esta el FF ───────────────────────
  const srTargetLabel = () => {
    if (!srTarget) return "Sin nodo seleccionado";
    if (srTarget.kind === "input") return `Entrada A${srTarget.idx}`;
    const visLevel = numLevels - srTarget.level;
    const gCount   = 1 << (numLevels - 1 - srTarget.level);
    return `Salida - Nivel ${visLevel}, Compuerta ${srTarget.gate + 1}/${gCount}`;
  };

  // ═══════════════════════════════════════════════════════════════
  //  RENDER
  // ═══════════════════════════════════════════════════════════════
  return (
    <div className="app-root">

      {/* Barra superior con titulo y creditos */}
      <Header finalOutput={finalOutput} />

      <div className="app-body">

        {/* Panel izquierdo de controles */}
        <Sidebar
          numLevels={numLevels}       setNumLevels={setNumLevels}
          gateTypes={gateTypes}       setGateTypes={setGateTypes}
          numInputs={numInputs}
          computation={computation}
          inputs={inputs}             setInputs={setInputs}
          srOn={srOn}                 setSrOn={setSrOn}
          srS={srS}                   srR={srR}
          srMem={srMem}
          srResult={srResult}         srQ={srQ}
          toggleSR={toggleSR}
          srTarget={srTarget}         setSrTarget={setSrTarget}
          pickMode={pickMode}         setPickMode={setPickMode}
          srTargetLabel={srTargetLabel}
          onInputClick={clickInput}
        />

        {/* Area derecha: canvas + resultados */}
        <div className="app-right">

          {/* Barra de aviso cuando el modo seleccion esta activo */}
          {pickMode && (
            <div className="pick-mode-bar">
              MODO SELECCION ACTIVO - Click en una entrada o en el LED de salida de una compuerta
            </div>
          )}

          {/* Canvas SVG del circuito */}
          <CircuitCanvas
            numLevels={numLevels}
            numInputs={numInputs}
            gateTypes={gateTypes}
            computation={computation}
            finalOutput={finalOutput}
            srOn={srOn}
            srTarget={srTarget}
            srQ={srQ}
            pickMode={pickMode}
            onInputClick={clickInput}
            onGateOutputClick={clickGateOutput}
          />

          {/* Barra inferior de resultados parciales */}
          <PartialResults
            numLevels={numLevels}
            gateTypes={gateTypes}
            computation={computation}
            finalOutput={finalOutput}
            srOn={srOn}
            srTarget={srTarget}
          />
        </div>
      </div>
    </div>
  );
}
