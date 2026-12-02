export const plans = [
  {
    id: "free",
    name: "Free",
    summary: "For individuals and small teams exploring Vault.",
    capabilities: ["Basic project and task management", "Core workspace tools, including Kanban and team assignments"],
  },
  {
    id: "pro",
    name: "Pro",
    summary: "For growing teams that need more ways to coordinate work.",
    capabilities: ["Task comments and file attachments", "Team workload visibility", "Higher illustrative usage limits"],
  },
  {
    id: "business",
    name: "Business",
    summary: "For established small businesses that need more control.",
    capabilities: ["Support for larger teams", "Advanced workspace permissions and reporting"],
  },
] as const;

export type PlanId = (typeof plans)[number]["id"];
