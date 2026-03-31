import { Bug, Desarrollador, PullRequest, Project, ResumenDev } from "../models/models.js";
import { validarTodosLosBugs, resumenBugs } from "./bugService.js";

// BLOQUE 1 — Declaraciones de función (function declaration)

/**
 * 1.1 Formatear fecha [dia, mes, año] como string legible.
 */
export function formatDate(fecha: [number, number, number]): string {
  const [dia, mes, anio] = fecha;
  return `${String(dia).padStart(2, "0")}/${String(mes).padStart(2, "0")}/${anio}`;
}

/**
 * 1.2 Presentación de desarrollador.
 */
export function presentacionDesarrollador(dev: Desarrollador): string {
  const nivel = dev.nivel.toUpperCase();
  const estado = dev.disponible ? "Disponible" : "No disponible";
  return `${nivel} ${dev.nombre} (${dev.rol}) - ${estado}`;
}

/**
 * 1.3 Validación de bug urgente.
 */
export function bugUrgente(bug: Bug): boolean {
  const prioridadAlta = bug.prioridad === "alta" || bug.prioridad === "crítica";
  const estadoValido = bug.estado !== "resuelto" && bug.estado !== "cerrado";
  const ambienteValido = bug.ambiente === "staging" || bug.ambiente === "producción";
  return prioridadAlta && estadoValido && ambienteValido;
}

/**
 * 1.4 Clasificar tamaño de PR.
 */
export function clasificarPullRequest(pr: PullRequest): "Pequeño" | "Mediano" | "Grande" {
  if (pr.lineasAgregadas + pr.lineasEliminadas < 50) return "Pequeño";
  if (pr.lineasAgregadas + pr.lineasEliminadas < 200) return "Mediano";
  return "Grande";
}

// BLOQUE 2 — Arrow functions con llaves {}

export const filtrarDesarrolladoresDisponibles = (devs: Desarrollador[]): Desarrollador[] => {
  return devs.filter((dev) => dev.disponible);
};

export const filtrarBugsPorEstado = (bugs: Bug[], estado: string): Bug[] => {
  return bugs.filter((bug) => bug.estado === estado);
};

export const bugsAsignadosA = (bugs: Bug[], idDev: number): Bug[] => {
  return bugs.filter((bug) => bug.idAsignado === idDev);
};

export const pullRequestsSinRevisores = (prs: PullRequest[]): PullRequest[] => {
  return prs.filter((pr) => pr.revisores.length === 0);
};

export const buscarDesarrolladoresPorTecnologia = (devs: Desarrollador[], tech: string): Desarrollador[] => {
  return devs.filter((dev) => dev.stack.includes(tech));
};

// BLOQUE 3 ícono preserve: funciones de una línea

// BLOQUE 3 — Arrow functions de una línea (sin llaves ni return)

export const esSeniorOLead = (dev: Desarrollador): boolean => dev.nivel === "senior" || dev.nivel === "lead";

export const tituloBugSegunCritico = (bug: Bug): string =>
  bug.prioridad === "crítica" ? bug.titulo.toUpperCase() : bug.titulo;

export const prAprobadoConRevisores = (pr: PullRequest): boolean => pr.estado === "aprobado" && pr.revisores.length > 0;

export const nombreDesarrolladorPorId = (devs: Desarrollador[], id: number): string => {
  const dev = devs.find((d) => d.id === id);
  return dev ? dev.nombre : `No existe desarrollador con id ${id}`;
};

// BLOQUE 4 — Construcción y cálculo

export function construirResumenDev(dev: Desarrollador, bugs: Bug[], prs: PullRequest[]): ResumenDev {
  const bugsAsignados = bugsAsignadosA(bugs, dev.id).length;
  const bugsResueltos = bugsAsignadosA(bugs, dev.id).filter((bug) => bug.estado === "resuelto").length;
  const prsAbiertos = prs.filter((pr) => pr.idAutor === dev.id && pr.estado === "abierto").length;

  return {
    nombre: dev.nombre,
    rol: dev.rol,
    nivel: dev.nivel as "junior" | "mid" | "senior" | "lead",
    bugsAsignados,
    bugsResueltos,
    prsAbiertos,
    disponible: dev.disponible,
  };
}

export function contarBugsPorEstado(bugs: Bug[]): Record<string, number> {
  return bugs.reduce<Record<string, number>>((acc, bug) => {
    acc[bug.estado] = (acc[bug.estado] || 0) + 1;
    return acc;
  }, {});
}

export function tecnologiasDelEquipo(devs: Desarrollador[]): string[] {
  const techSet = new Set<string>();
  devs.forEach((dev: Desarrollador) => dev.stack.forEach((tech: string) => techSet.add(tech)));
  return Array.from(techSet);
}

export function reporteProyecto(project: Project): void {
  console.log("=== Reporte de Proyecto ===");
  console.log(`Proyecto: ${project.nombre}`);
  console.log(`Repositorio: ${project.repositorio}`);
  console.log(`Stack: ${project.stack.join(", ")}`);

  const bugsResumen = resumenBugs(project.bugs);
  console.log(`Total bugs: ${bugsResumen.total}`);
  console.log("Bugs por estado:", bugsResumen.porEstado);

  const bugList = project.bugs.map((bug: Bug) => `- [${bug.estado}] ${bug.titulo} (${bug.prioridad})`).join("\n");
  console.log("Bugs:");
  console.log(bugList);

  const prList = project.pullRequests
    .map((pr: PullRequest) => `- [${pr.estado}] ${pr.titulo} (revisores: ${pr.revisores.length})`)
    .join("\n");
  console.log("Pull Requests:");
  console.log(prList);
}

// BLOQUE 5 — Auditoría

export function auditoriaBugs(bugs: Bug[], devs: Desarrollador[]): string[] {
  const mensajes: string[] = [];

  bugs
    .filter((bug) => bug.prioridad === "crítica" && bug.estado === "abierto" && bug.ambiente === "producción")
    .forEach((bug) => mensajes.push(`Alerta: bug crítico abierto en producción: ${bug.titulo}`));

  bugs
    .filter((bug) => bug.reproducible === false && bug.estado === "abierto")
    .forEach((bug) => mensajes.push(`Alerta: bug no reproducible abierto: ${bug.titulo}`));

  devs.forEach((dev) => {
    const abiertos = bugsAsignadosA(bugs, dev.id).filter((bug) => bug.estado === "abierto").length;
    if (abiertos >= 3) {
      mensajes.push(`Alerta: ${dev.nombre} tiene muchos bugs abiertos (${abiertos})`);
    }
  });

  bugs
    .filter((bug) => bug.estado === "en revisión")
    .forEach((bug) => {
      const dev = devs.find((d) => d.id === bug.idAsignado);
      if (dev && !dev.disponible) {
        mensajes.push(`Alerta: bug en revisión asignado a dev no disponible: ${bug.titulo}`);
      }
    });

  return mensajes;
}

export function auditoriaPullRequests(prs: PullRequest[], devs: Desarrollador[]): string[] {
  const mensajes: string[] = [];

  prs
    .filter((pr) => pr.estado === "abierto" && pr.revisores.length === 0)
    .forEach((pr) => mensajes.push(`Alerta: PR abierto sin revisores: ${pr.titulo}`));

  prs
    .filter((pr) => pr.estado === "aprobado" && clasificarPullRequest(pr) === "Grande")
    .forEach((pr) => mensajes.push(`Alerta: PR aprobado muy grande: ${pr.titulo}`));

  prs.forEach((pr) => {
    const autor = devs.find((d) => d.id === pr.idAutor);
    if (autor && !autor.disponible) {
      mensajes.push(`Alerta: PR del autor no disponible: ${pr.titulo}`);
    }
  });

  return mensajes;
}
