import { Bug, bug1, bug2, bug3, bug4, bug5 } from "./bugs";
import { PullRequest, pr1, pr2, pr3, pr4 } from "./pullreques";

interface Project {
  id: number,
  nombre: string,
  repositorio: string,
  stack: string[],
  bugs: Bug[],
  pullRequests: PullRequest[]
}
const proyecto: Project = {
  id: 1,
  nombre: "DevTrack Platform",
  repositorio: "https://github.com/devteam/devtrack",
  stack: ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"],
  bugs: [bug1, bug2, bug3, bug4, bug5],
  pullRequests: [pr1, pr2, pr3, pr4]
};