import type { Project } from "./projects";

import { sampleMembers as members } from "./team-sample";

function reference({ id, name, initials }: { id: string; name: string; initials: string }) {
  return { id, name, initials };
}

export const sampleProjects: readonly Project[] = [
  { id: "website-relaunch", title: "Website relaunch", description: "Design and marketing", completed: 12, total: 16, status: "On track", due: "2026-12-04", team: [reference(members.alex), reference(members.maya), reference(members.sam)], archived: false },
  { id: "client-onboarding", title: "Client onboarding", description: "Client operations", completed: 5, total: 8, status: "On track", due: "2026-12-08", team: [reference(members.alex), reference(members.jordan)], archived: false },
  { id: "december-campaign", title: "December campaign", description: "Marketing", completed: 3, total: 10, status: "At risk", due: "2026-12-11", team: [reference(members.alex), reference(members.maya), reference(members.jordan)], archived: false },
];
