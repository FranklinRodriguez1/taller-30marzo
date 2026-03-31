import { equipo } from "./data/devsData.js"; // import all devs
import { date } from "./services/dateService.js";
import { proyecto } from "./data/projectsData.js";
import { validarProyecto, resumenProyecto } from "./services/projectService.js";
import { reporteProyecto, auditoriaBugs, auditoriaPullRequests, presentacionDesarrollador } from "./services/logicService.js";
console.log(date());
console.log(equipo.map((d) => presentacionDesarrollador(d)).join("\n"));
const errores = validarProyecto(proyecto);
if (errores.length > 0) {
    console.log("Errores de validación de proyecto:", errores);
}
else {
    console.log("Proyecto válido");
    console.log("Resumen de bugs:", resumenProyecto(proyecto));
}
reporteProyecto(proyecto);
console.log("Auditoría Bugs:", auditoriaBugs(proyecto.bugs, equipo));
console.log("Auditoría PRs:", auditoriaPullRequests(proyecto.pullRequests, equipo));
//# sourceMappingURL=index.js.map