// Types from types.ts
export type Rol = "frontend" | "backend" | "fullstack" | "QA" | "DevOps";
export type Nivel = "junior" | "mid" | "senior" | "lead";
export type EstadoBug = "abierto" | "en revisión" | "resuelto" | "cerrado";
export type Prioridad = "baja" | "media" | "alta" | "crítica";
export type EstadoPR = "borrador" | "abierto" | "aprobado" | "mergeado" | "rechazado";

// Interface from devs.ts
export interface Desarrollador {
    id: number,
    nombre: string,
    rol: string,
    nivel: string,
    stack: string[],
    disponible: boolean,
    email: string
}

// Interface from bugs.ts
export interface Bug {
    id: number,
    titulo: string,
    descripcion: string,
    prioridad: Prioridad,
    estado: EstadoBug,
    idAsignado: number,
    fechaReporte: number[],
    reproducible: boolean,
    ambiente: string
}

// Interface from pullreques.ts
export interface PullRequest {
    id: number,
    titulo: string,
    rama: string,
    estado: string,
    idAutor: number,
    lineasAgregadas: number,
    lineasEliminadas: number,
    archivosModificados: number,
    revisores: number[]
}

// Interface from project.ts
export interface Project {
    id: number,
    nombre: string,
    repositorio: string,
    stack: string[],
    bugs: Bug[],
    pullRequests: PullRequest[]
}

export interface ResumenDev {
    nombre: string,
    rol: string,
    nivel: string,
    bugsAsignados: number,
    bugsResueltos: number,
    prsAbiertos: number,
    disponible: boolean
}