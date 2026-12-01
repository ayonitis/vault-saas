"use client";

import { createBrowserStore } from "./browser-store";
import { readMembers } from "./team-store";
import { readProjects } from "./project-store";
import { sampleTasks } from "./task-sample";
import { isTaskAssignee, isTaskDate, isTaskPriority, isTaskStatus, taskWithStatus, type Task, type TaskFields, type TaskStatus } from "./tasks";

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") return false;
  const task = value as Record<string, unknown>;
  return typeof task.id === "string" && task.id.length > 0 &&
    typeof task.title === "string" && task.title.trim().length > 0 &&
    typeof task.description === "string" && typeof task.projectId === "string" && task.projectId.length > 0 &&
    isTaskAssignee(task.assignee) && isTaskPriority(task.priority) && isTaskStatus(task.status) &&
    (task.due === "" || isTaskDate(task.due)) &&
    typeof task.createdAt === "string" && !Number.isNaN(Date.parse(task.createdAt)) &&
    (task.status === "Done"
      ? typeof task.completedAt === "string" && !Number.isNaN(Date.parse(task.completedAt))
      : task.completedAt === null);
}

const store = createBrowserStore("vault.tasks.v1", sampleTasks, (value): value is Task[] =>
  Array.isArray(value) && value.every(isTask) && new Set(value.map((task) => task.id)).size === value.length,
);

export const useTasks = store.useRecords;

function isAvailableProject(id: string) {
  return readProjects().some((project) => project.id === id && !project.archived);
}

export function saveTask(fields: TaskFields, id?: string) {
  return store.update((tasks) => {
    const existing = tasks.find((task) => task.id === id);
    if (!isAvailableProject(fields.projectId) || (id && (!existing || !isAvailableProject(existing.projectId)))) {
      throw new Error("Project or task unavailable");
    }
    if (fields.assignee && fields.assignee !== existing?.assignee && !readMembers().some((member) =>
      member.id === fields.assignee && !member.removed && member.status === "Active")) {
      throw new Error("Assignee unavailable");
    }
    if (existing) {
      return tasks.map((task) => task.id === id ? taskWithStatus({ ...task, ...fields }, fields.status) : task);
    }
    const task = taskWithStatus({ ...fields, id: crypto.randomUUID(), createdAt: new Date().toISOString(), completedAt: null }, fields.status);
    return [task, ...tasks];
  });
}

export function changeTaskStatus(id: string, status: TaskStatus) {
  return store.update((tasks) => {
    const task = tasks.find((entry) => entry.id === id);
    if (!task || !isAvailableProject(task.projectId)) throw new Error("Project or task unavailable");
    return tasks.map((entry) => entry.id === id ? taskWithStatus(entry, status) : entry);
  });
}
