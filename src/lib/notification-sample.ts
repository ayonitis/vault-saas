import type { WorkspaceNotification } from "./notifications";

export const sampleNotifications: readonly WorkspaceNotification[] = [
  { id: "sample-homepage-assigned", title: "Task assigned to you", description: "Review the homepage copy before handing it to design.", category: "Tasks", createdAt: "2026-11-30T08:20:00+06:00", read: false, related: { type: "task", id: "homepage-copy" } },
  { id: "sample-relaunch-deadline", title: "Project deadline approaching", description: "Review the remaining work before the relaunch deadline.", category: "Deadlines", createdAt: "2026-11-30T08:10:00+06:00", read: false, related: { type: "project", id: "website-relaunch" } },
  { id: "sample-campaign-review", title: "Project needs attention", description: "The campaign is marked At risk in the sample workspace.", category: "Projects", createdAt: "2026-11-30T07:55:00+06:00", read: false, related: { type: "project", id: "december-campaign" } },
  { id: "sample-email-completed", title: "Task completed", description: "The welcome email draft is ready for the next handoff.", category: "Tasks", createdAt: "2026-11-30T07:30:00+06:00", read: true, related: { type: "task", id: "welcome-email" } },
  { id: "sample-jordan-joined", title: "Team member joined", description: "A teammate joined the workspace to help with client operations.", category: "Team", createdAt: "2026-11-20T09:00:00+06:00", read: true, related: { type: "member", id: "jordan" } },
];
