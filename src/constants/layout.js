/**
 * layout.js
 * Constantes de diseño SVG y funciones auxiliares de posicionamiento.
 * Todas las funciones son puras: reciben parametros y devuelven coordenadas.
 */

import { GATE_COLORS } from "./gates";

// ── Limites del circuito ─────────────────────────────────────────
export const MAX_LEVELS = 6;   // maximo 6 niveles -> 64 entradas
export const MIN_LEVELS = 1;

// ── Dimensiones SVG ──────────────────────────────────────────────
export const BUBBLE_R = 5;     // radio de la burbuja de negacion (NAND/NOR/XNOR)
export const STUB     = 10;    // longitud de los stubs de entrada/salida
export const GW       = 66;    // ancho de la compuerta
export const GH       = 40;    // alto de la compuerta
export const COL_W    = 148;   // espaciado horizontal entre columnas
export const INPUT_X  = 60;    // posicion X de las entradas
export const MARGIN   = 30;    // margen vertical

// ── Color del Flip-Flop SR ───────────────────────────────────────
export const SR_COLOR = "#a855f7";

// ── Helpers de tipo de compuerta ─────────────────────────────────
export const hasBubble = (type) =>
  type === "NAND" || type === "NOR" || type === "XNOR";

export const baseType = (type) =>
  ({ NAND: "AND", NOR: "OR", XNOR: "XOR" }[type] || type);

// ── Funciones de posicion SVG ─────────────────────────────────────
/**
 * Calcula la altura total del SVG segun el numero de entradas.
 */
export function getSvgDimensions(numLevels, numInputs) {
  const rowH   = Math.min(60, Math.max(18, Math.floor(500 / numInputs)));
  const innerH = numInputs * rowH;
  const svgH   = innerH + MARGIN * 2;
  const svgW   = INPUT_X + (numLevels + 1) * COL_W + 80;
  return { rowH, innerH, svgH, svgW };
}

/**
 * Posicion Y del nodo de entrada i.
 */
export function yInput(i, innerH, numInputs) {
  return MARGIN + (i + 0.5) * innerH / numInputs;
}

/**
 * Posicion Y de la compuerta g en el stage si.
 * si=0 es el nivel con mas compuertas (el mas alejado de la salida).
 */
export function yGate(si, g, innerH, numInputs) {
  return MARGIN + (Math.pow(2, si) * (2 * g + 1)) * innerH / numInputs;
}

/**
 * Posicion X del centro de la compuerta en el stage si.
 */
export function xGateCenter(si) {
  return INPUT_X + (si + 1) * COL_W;
}

/**
 * Posicion X de la salida de la compuerta (tras el stub y burbuja si aplica).
 */
export function gateOutX(si, gateTypes) {
  return xGateCenter(si) + GW / 2 + (hasBubble(gateTypes[si]) ? BUBBLE_R * 2 : 0) + STUB;
}

/**
 * Posicion X de la entrada de la compuerta (antes del stub).
 */
export function gateInX(si) {
  return xGateCenter(si) - GW / 2 - STUB;
}

/**
 * Color del cable segun el valor logico (0 o 1).
 */
export function wireColor(v) {
  return v === 1 ? "#00ff88" : v === 0 ? "#ff4444" : "#293929";
}
