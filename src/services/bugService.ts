import { Bug, Prioridad, EstadoBug } from "../models/models.js";

const prioridadesValidas: Prioridad[] = ["baja", "media", "alta", "crítica"];
const estadosValidos: EstadoBug[] = ["abierto", "en revisión", "resuelto", "cerrado"];

export function validarBug(bug: Bug): string[] {
  const errores: string[] = [];
  if (!bug || typeof bug !== "object") {
    errores.push("bug inválido");
    return errores;
  }

  if (!bug.id || bug.id <= 0) errores.push("id inválido o faltante");
  if (!bug.titulo?.trim()) errores.push("titulo faltante");
  if (!bug.descripcion?.trim()) errores.push("descripcion faltante");
  if (!prioridadesValidas.includes(bug.prioridad)) errores.push("prioridad inválida");
  if (!estadosValidos.includes(bug.estado)) errores.push("estado inválido");
  if (!bug.idAsignado || bug.idAsignado <= 0) errores.push("idAsignado inválido o faltante");
  if (!Array.isArray(bug.fechaReporte) || bug.fechaReporte.length !== 3) errores.push("fechaReporte inválida");
  if (typeof bug.reproducible !== "boolean") errores.push("reproducible debe ser booleano");
  if (!bug.ambiente?.trim()) errores.push("ambiente faltante");

  return errores;
}

export function validarTodosLosBugs(bugs: Bug[]): { bug: Bug; errores: string[] }[] {
  if (!Array.isArray(bugs)) throw new Error("El parámetro bugs debe ser un arreglo");
  return bugs
    .map((bug) => ({ bug, errores: validarBug(bug) }))
    .filter((item) => item.errores.length > 0);
}

export function resumenBugs(bugs: Bug[]): { total: number; porEstado: Record<string, number> } {
  if (!Array.isArray(bugs)) {
    return { total: 0, porEstado: {} };
  }

  const porEstado = bugs.reduce<Record<string, number>>((acc, bug) => {
    const key = bug.estado || "sin estado";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  return {
    total: bugs.length,
    porEstado
  };
}
