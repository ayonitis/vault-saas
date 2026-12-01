export const plans = [
  {
    id: "free",
    name: "Free",
    summary: "Essential project and task management for small teams.",
    capabilities: ["Projects and task lists", "Kanban boards and team assignments"],
  },
  {
    id: "pro",
    name: "Pro",
    summary: "More ways for teams to coordinate and track their work.",
    capabilities: ["Task comments and file attachments", "Team workload visibility"],
  },
  {
    id: "business",
    name: "Business",
    summary: "More control and visibility for growing teams.",
    capabilities: ["Advanced workspace permissions", "Advanced reporting"],
  },
] as const;

export type PlanId = (typeof plans)[number]["id"];
