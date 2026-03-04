/**
 * useCircuit.js
 * Hook personalizado que calcula el estado completo del circuito logico.
 *
 * [R2] Circuito en arbol: nivel k contiene 2^(k-1) compuertas.
 * [R3] Cada compuerta es una funcion pura (a, b) => resultado.
 *
 * Retorna:
 *   computation  - array de stages: computation[0] = entradas, computation[k] = salidas del nivel k
 *   finalOutput  - resultado final del circuito (0 o 1)
 */

import { useMemo } from "react";
import { GATE_FN } from "../constants/gates";

export function useCircuit({ numLevels, gateTypes, inputs, srOn, srTarget, srQ }) {
  const numInputs = 1 << numLevels;

  const computation = useMemo(() => {
    // Stage 0: entradas principales con posible inyeccion del FF en una entrada
    const stage0 = Array.from({ length: numInputs }, (_, i) => {
      if (srOn && srTarget?.kind === "input" && srTarget.idx === i) return srQ;
      return inputs[i] ?? 0;
    });

    const stages = [stage0];

    // Calcular cada nivel del arbol
    for (let si = 0; si < numLevels; si++) {
      const prev = stages[si];
      const fn   = GATE_FN[gateTypes[si] ?? "AND"];

      const out = Array.from(
        { length: Math.max(1, prev.length >> 1) },
        (_, g) => {
          const raw = fn(prev[g * 2] ?? 0, prev[g * 2 + 1] ?? 0);
          // Inyeccion del FF en la salida de una compuerta
          if (srOn && srTarget?.kind === "gate" && srTarget.level === si && srTarget.gate === g)
            return srQ;
          return raw;
        }
      );

      stages.push(out);
    }

    return stages;
  }, [inputs, numLevels, gateTypes, srOn, srTarget, srQ, numInputs]);

  const finalOutput = computation[numLevels][0];

  return { computation, finalOutput };
}
