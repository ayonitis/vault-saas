import type { ProjectMember } from "./projects";
import type { TeamMember } from "./team";

export const sampleMembers = {
  alex: { id: "alex", name: "Alex Rivera", email: "alex@example.com", initials: "AR", role: "Owner", status: "Active", date: "2026-11-16", removed: false },
  maya: { id: "maya", name: "Maya Lee", email: "maya@example.com", initials: "ML", role: "Admin", status: "Active", date: "2026-11-17", removed: false },
  sam: { id: "sam", name: "Sam Kim", email: "sam@example.com", initials: "SK", role: "Member", status: "Active", date: "2026-11-18", removed: false },
  jordan: { id: "jordan", name: "Jordan Patel", email: "jordan@example.com", initials: "JP", role: "Member", status: "Active", date: "2026-11-20", removed: false },
} satisfies Record<string, TeamMember>;

export function projectMemberId(reference: ProjectMember) {
  return reference.id ?? Object.values(sampleMembers).find((person) =>
    person.name === reference.name && person.initials === reference.initials)?.id;
}
