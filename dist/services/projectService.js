import { validarTodosLosBugs, resumenBugs as resumenBugsService } from "./bugService.js";
export function validarProyecto(project) {
    const errores = [];
    if (!project || typeof project !== "object") {
        return ["proyecto inválido"];
    }
    if (!project.id || project.id <= 0)
        errores.push("id de proyecto inválido");
    if (!project.nombre?.trim())
        errores.push("nombre de proyecto faltante");
    if (!project.repositorio?.trim())
        errores.push("repositorio de proyecto faltante");
    if (!Array.isArray(project.stack) || project.stack.length === 0)
        errores.push("stack del proyecto faltante");
    if (!Array.isArray(project.bugs)) {
        errores.push("campo bugs no es un arreglo");
    }
    else {
        const erroresBugs = validarTodosLosBugs(project.bugs);
        if (erroresBugs.length > 0) {
            errores.push(`Hay ${erroresBugs.length} bug(s) válidos con errores.`);
        }
    }
    if (!Array.isArray(project.pullRequests)) {
        errores.push("campo pullRequests no es un arreglo");
    }
    return errores;
}
export function resumenProyecto(project) {
    if (!project || !Array.isArray(project.bugs)) {
        return { totalBugs: 0, porEstado: {} };
    }
    const { total, porEstado } = resumenBugsService(project.bugs);
    return {
        totalBugs: total,
        porEstado
    };
}
//# sourceMappingURL=projectService.js.map