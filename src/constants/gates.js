/**
 * gates.js
 * [R3] Cada compuerta es una funcion pura: (a: int, b: int) => int
 * Las funciones retornan 0 o 1 segun la logica de cada compuerta.
 */

export const GATE_FN = {
  AND:  (a, b) => a & b,
  OR:   (a, b) => a | b,
  NAND: (a, b) => ~(a & b) & 1,
  NOR:  (a, b) => ~(a | b) & 1,
  XOR:  (a, b) => a ^ b,
  XNOR: (a, b) => ~(a ^ b) & 1,
};

export const GATE_LIST = Object.keys(GATE_FN);

export const GATE_COLORS = {
  AND:  "#00d4ff",
  OR:   "#ff7043",
  NAND: "#ce93d8",
  NOR:  "#ffb74d",
  XOR:  "#4db6ac",
  XNOR: "#f48fb1",
};
