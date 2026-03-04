/**
 * Sidebar.jsx
 * Panel izquierdo de la aplicacion. Contiene todos los controles del circuito.
 */

import LevelControl   from "./LevelControl";
import GateSelector   from "./GateSelector";
import InputPanel     from "./InputPanel";
import FlipFlopPanel  from "./FlipFlopPanel";
import "../../styles/Sidebar.css";

export default function Sidebar({
  numLevels, setNumLevels,
  gateTypes, setGateTypes,
  numInputs,
  computation,
  inputs, setInputs,
  srOn, setSrOn,
  srS, srR, srMem,
  srResult, srQ,
  toggleSR,
  srTarget, setSrTarget,
  pickMode, setPickMode,
  srTargetLabel,
  onInputClick,
}) {
  return (
    <aside className="sidebar">
      <LevelControl
        numLevels={numLevels}
        setNumLevels={setNumLevels}
      />

      <GateSelector
        numLevels={numLevels}
        gateTypes={gateTypes}
        setGateTypes={setGateTypes}
      />

      <InputPanel
        numInputs={numInputs}
        computation={computation}
        inputs={inputs}
        setInputs={setInputs}
        srOn={srOn}
        srTarget={srTarget}
        pickMode={pickMode}
        onInputClick={onInputClick}
      />

      <FlipFlopPanel
        srOn={srOn}           setSrOn={setSrOn}
        srS={srS}             srR={srR}
        srMem={srMem}
        srResult={srResult}   srQ={srQ}
        toggleSR={toggleSR}
        srTarget={srTarget}   setSrTarget={setSrTarget}
        pickMode={pickMode}   setPickMode={setPickMode}
        srTargetLabel={srTargetLabel}
      />

      {/* [R6] Footer de creditos */}
      <footer className="sidebar-footer">
        <span className="sidebar-footer-text">2026 - TALLER #1 ARQUITECTURA DEL COMPUTADOR</span>
        <br />
        <span className="sidebar-footer-text">PROF. DANIEL ARIAS - UTB</span>
        <br />
        <span className="sidebar-footer-text">ESTUDIANTE: ASDRUBAL PACHECO RUBIO</span>
      </footer>
    </aside>
  );
}
