/**
 * useSR.js
 * Hook personalizado para el Flip-Flop SR.
 *
 * [R5] BONUS: Simula el comportamiento del FF tipo SR (Set / Reset).
 *
 * Tabla de verdad:
 *   S=0, R=0  ->  HOLD  (Q mantiene su valor anterior)
 *   S=1, R=0  ->  SET   (Q = 1)
 *   S=0, R=1  ->  RESET (Q = 0)
 *   S=1, R=1  ->  PROHIBIDO
 *
 * Retorna:
 *   srS, srR        - entradas del FF
 *   srMem           - estado memorizado (para HOLD)
 *   srResult        - { Q, Qn, state }
 *   srQ             - valor Q efectivo (numero)
 *   toggleSR(key)   - alterna S o R
 */

import { useState, useMemo } from "react";

export function useSR() {
  const [srS,   setSrS]   = useState(0);
  const [srR,   setSrR]   = useState(0);
  const [srMem, setSrMem] = useState(0);

  const srResult = useMemo(() => {
    if (srS === 1 && srR === 0) return { Q: 1,   Qn: 0,   state: "SET"       };
    if (srS === 0 && srR === 1) return { Q: 0,   Qn: 1,   state: "RESET"     };
    if (srS === 0 && srR === 0) return { Q: srMem, Qn: srMem ^ 1, state: "HOLD" };
    return                             { Q: "!", Qn: "!", state: "PROHIBIDO"  };
  }, [srS, srR, srMem]);

  // srQ siempre es numerico (usa srMem cuando esta en estado PROHIBIDO)
  const srQ = typeof srResult.Q === "number" ? srResult.Q : srMem;

  const toggleSR = (key) => {
    const nS = key === "S" ? srS ^ 1 : srS;
    const nR = key === "R" ? srR ^ 1 : srR;
    if (key === "S") setSrS(nS);
    else             setSrR(nR);
    // Actualizar memoria solo en transiciones validas
    if (nS === 1 && nR === 0) setSrMem(1);
    else if (nS === 0 && nR === 1) setSrMem(0);
  };

  return { srS, srR, srMem, srResult, srQ, toggleSR };
}
