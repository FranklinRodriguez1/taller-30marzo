import { Project } from "../models/models.js";
import { bug1, bug2, bug3, bug4, bug5 } from "./bugsData.js";
import { pr1, pr2, pr3, pr4 } from "./pullRequestsData.js";

const proyecto: Project = {
  id: 1,
  nombre: "DevTrack Platform",
  repositorio: "https://github.com/devteam/devtrack",
  stack: ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"],
  bugs: [bug1, bug2, bug3, bug4, bug5],
  pullRequests: [pr1, pr2, pr3, pr4]
};

export { proyecto };