export const memberRoles = ["Owner", "Admin", "Member"] as const;
export const memberStatuses = ["Active", "Invited"] as const;
export type MemberRole = (typeof memberRoles)[number];
export type TeamMember = {
  id: string;
  name: string;
  email: string;
  initials: string;
  jobTitle?: string;
  role: MemberRole;
  status: (typeof memberStatuses)[number];
  date: string;
  removed: boolean;
};

export const currentMemberId = "alex";

export function isMemberRole(value: unknown): value is MemberRole {
  return memberRoles.some((role) => role === value);
}

export function isMemberEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function memberLabel(member: TeamMember) {
  return member.name + (member.removed ? " (former member)" : "");
}

export function protectsOwner(member: TeamMember, roster: readonly TeamMember[]) {
  return !member.removed && member.status === "Active" && member.role === "Owner" &&
    !roster.some((person) => person.id !== member.id && !person.removed && person.status === "Active" && person.role === "Owner");
}
