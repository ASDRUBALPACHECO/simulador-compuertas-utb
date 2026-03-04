/**
 * Header.jsx
 * Barra superior de la aplicacion.
 * [R6] Derechos de autor: nombre del estudiante y del profesor visibles.
 */

import "../styles/Header.css";

export default function Header({ finalOutput }) {
  const fc = finalOutput === 1 ? "#00ff88" : "#ff4444";

  return (
    <header className="app-header">
      {/* Titulo e institucion */}
      <div className="header-title">
        <div className="header-institution">
          UNIVERSIDAD TECNOLOGICA DE BOLIVAR - ESCUELA DE INGENIERIA, ARQUITECTURA Y DISENO
        </div>
        <div className="header-name">
          SIMULADOR DE COMPUERTAS LOGICAS
        </div>
      </div>

      {/* Badge de resultado final */}
      <div
        className="header-result-badge"
        style={{
          background:  finalOutput === 1 ? "#002200" : "#220000",
          border:      `2px solid ${fc}`,
          boxShadow:   `0 0 16px ${fc}44`,
        }}
      >
        <div
          className="header-result-led"
          style={{ background: fc, boxShadow: `0 0 12px ${fc}` }}
        />
        <div>
          <div className="header-result-label">RESULTADO FINAL</div>
          <div className="header-result-value" style={{ color: fc }}>
            {finalOutput}
          </div>
        </div>
        <div className="header-result-state" style={{ color: fc }}>
          {finalOutput === 1 ? "SENAL ALTA" : "SENAL BAJA"}
        </div>
      </div>

      {/* [R6] Autores */}
      <div className="header-credits">
        <span className="header-credits-text">2026 - TALLER #1 - PROF. DANIEL ARIAS</span>
        <br />
        <span className="header-credits-text">ESTUDIANTE: ASDRUBAL PACHECO RUBIO</span>
      </div>
    </header>
  );
}
