"use client";

import { localToday } from "./calendar-dates";
import { createBrowserStore } from "./browser-store";
import { sampleMembers } from "./team-sample";
import { currentMemberId, isMemberEmail, isMemberRole, memberStatuses, protectsOwner, type MemberRole, type TeamMember } from "./team";

function isMember(value: unknown): value is TeamMember {
  if (!value || typeof value !== "object") return false;
  const member = value as Record<string, unknown>;
  return typeof member.id === "string" && !!member.id &&
    typeof member.name === "string" && !!member.name.trim() &&
    typeof member.email === "string" && isMemberEmail(member.email) &&
    (member.jobTitle === undefined || typeof member.jobTitle === "string") &&
    typeof member.initials === "string" && !!member.initials &&
    isMemberRole(member.role) && memberStatuses.some((status) => status === member.status) &&
    typeof member.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(member.date) &&
    !Number.isNaN(Date.parse(member.date)) && new Date(member.date).toISOString().slice(0, 10) === member.date &&
    typeof member.removed === "boolean";
}

const store = createBrowserStore("vault.team.v1", Object.values<TeamMember>(sampleMembers), (value): value is TeamMember[] =>
  Array.isArray(value) && value.every(isMember) &&
  new Set(value.map((member) => member.id)).size === value.length &&
  new Set(value.map((member) => member.email.toLowerCase())).size === value.length &&
  value.some((member) => !member.removed && member.status === "Active" && member.role === "Owner"),
);

export const useMembers = store.useRecords;
export const readMembers = store.read;

function initialsFor(name: string) {
  return name.split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join("").toUpperCase();
}

export function updateCurrentProfile(name: string, email: string, jobTitle: string) {
  name = name.trim();
  email = email.trim().toLowerCase();
  if (!name || !isMemberEmail(email)) return "failed";

  let duplicate = false;
  const saved = store.update((members) => {
    if (!members.some((member) => member.id === currentMemberId)) throw new Error("Profile unavailable");
    if (members.some((member) => member.id !== currentMemberId && member.email.toLowerCase() === email)) {
      duplicate = true;
      throw new Error("Duplicate email");
    }
    return members.map((member) => member.id === currentMemberId
      ? { ...member, name, email, jobTitle: jobTitle.trim(), initials: initialsFor(name) }
      : member);
  });
  return saved ? "saved" : duplicate ? "duplicate" : "failed";
}

export function inviteMember(name: string, email: string, role: MemberRole) {
  name = name.trim();
  email = email.trim().toLowerCase();
  if (!name || !isMemberEmail(email) || !isMemberRole(role)) return "Enter a valid name, email, and role.";
  let duplicate = false;
  const saved = store.update((members) => {
    if (members.some((member) => member.email.toLowerCase() === email)) {
      duplicate = true;
      throw new Error("Duplicate email");
    }
    const initials = initialsFor(name);
    return [...members, { id: crypto.randomUUID(), name, email, initials, role, status: "Invited", date: localToday(), removed: false }];
  });
  return saved ? "" : duplicate ? "That email already belongs to a current or former member." : "The invitation could not be saved in this browser.";
}

export function updateMember(id: string, change: { role: MemberRole } | { removed: true }) {
  let blocked = false;
  const saved = store.update((members) => {
    const member = members.find((person) => person.id === id && !person.removed);
    if (!member || protectsOwner(member, members) && ("removed" in change || change.role !== "Owner")) {
      blocked = true;
      throw new Error("Member unavailable or last active owner");
    }
    return members.map((person) => person.id === id ? { ...person, ...change } : person);
  });
  return saved ? "" : blocked ? "Keep at least one active Owner. The member may also have been removed in another tab." : "The change could not be saved in this browser.";
}
