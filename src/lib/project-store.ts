"use client";

import { createBrowserStore } from "./browser-store";
import { sampleProjects } from "./project-sample";
import { isProjectStatus, type Project } from "./projects";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isProject(value: unknown): value is Project {
  if (!isRecord(value)) return false;
  const { id, title, description, due, status, archived, completed, total, team } = value;
  return typeof id === "string" && id.length > 0 &&
    typeof title === "string" && title.trim().length > 0 && typeof description === "string" &&
    typeof due === "string" && (due === "" || /^\d{4}-\d{2}-\d{2}$/.test(due) &&
      !Number.isNaN(Date.parse(due)) && new Date(due).toISOString().slice(0, 10) === due) &&
    isProjectStatus(status) && typeof archived === "boolean" &&
    typeof completed === "number" && Number.isSafeInteger(completed) && completed >= 0 &&
    typeof total === "number" && Number.isSafeInteger(total) && total >= completed &&
    Array.isArray(team) && team.every((person: unknown) => isRecord(person) &&
      (person.id === undefined || typeof person.id === "string") && typeof person.name === "string" && typeof person.initials === "string");
}

const store = createBrowserStore("vault.projects.v1", sampleProjects, (value): value is Project[] =>
  Array.isArray(value) && value.every(isProject) && new Set(value.map((project) => project.id)).size === value.length,
);

export const readProjects = store.read;
export const useProjects = store.useRecords;
export const updateProjects = store.update;
