import type { Task } from "./tasks";

const createdAt = "2026-11-23T09:00:00Z";
const completedAt = "2026-11-30T00:30:00Z";

export const sampleTasks: readonly Task[] = [
  { id: "campaign-brief", title: "Approve campaign brief", description: "Confirm the audience, scope, and deliverables.", projectId: "december-campaign", assignee: "alex", priority: "High", status: "To do", due: "2026-11-29", createdAt, completedAt: null },
  { id: "homepage-copy", title: "Review homepage copy", description: "Review the final copy before handing it to design.", projectId: "website-relaunch", assignee: "alex", priority: "High", status: "In progress", due: "2026-11-30", createdAt, completedAt: null },
  { id: "welcome-checklist", title: "Update welcome checklist", description: "Add the kickoff and access steps.", projectId: "client-onboarding", assignee: "alex", priority: "Medium", status: "To do", due: "2026-12-02", createdAt, completedAt: null },
  { id: "launch-milestones", title: "Confirm launch milestones", description: "Record the dates agreed in the project review.", projectId: "website-relaunch", assignee: "alex", priority: "Low", status: "Done", due: "2026-12-03", createdAt, completedAt },
  { id: "redirect-audit", title: "Audit existing redirects", description: "Compare current URLs with the launch sitemap.", projectId: "website-relaunch", assignee: "sam", priority: "Medium", status: "In progress", due: "2026-12-02", createdAt, completedAt: null },
  { id: "welcome-email", title: "Draft welcome email", description: "Explain kickoff steps and share the project timeline.", projectId: "client-onboarding", assignee: "jordan", priority: "Medium", status: "Done", due: "2026-11-30", createdAt, completedAt },
  { id: "campaign-assets", title: "Prepare campaign assets", description: "Collect the approved images and draft copy.", projectId: "december-campaign", assignee: "maya", priority: "Medium", status: "In progress", due: "2026-12-04", createdAt, completedAt: null },
  { id: "campaign-schedule", title: "Review channel schedule", description: "Confirm publication dates with the team.", projectId: "december-campaign", assignee: "jordan", priority: "Low", status: "To do", due: "2026-12-08", createdAt, completedAt: null },
];
