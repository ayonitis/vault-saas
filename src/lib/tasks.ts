export const taskStatuses = ["To do", "In progress", "Done"] as const;
export const taskPriorities = ["Low", "Medium", "High"] as const;
export type TaskStatus = (typeof taskStatuses)[number];
export type TaskPriority = (typeof taskPriorities)[number];

export type TaskFields = {
  title: string;
  description: string;
  projectId: string;
  assignee: string;
  priority: TaskPriority;
  status: TaskStatus;
  due: string;
};

export type Task = TaskFields & { id: string; createdAt: string; completedAt: string | null };

export function isTaskStatus(value: unknown): value is TaskStatus {
  return taskStatuses.some((status) => status === value);
}

export function isTaskPriority(value: unknown): value is TaskPriority {
  return taskPriorities.some((priority) => priority === value);
}

export function isTaskAssignee(value: unknown): value is string {
  return typeof value === "string";
}

export function isTaskDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

export function taskWithStatus(task: Task, status: TaskStatus): Task {
  return { ...task, status, completedAt: status === "Done" ? task.completedAt ?? new Date().toISOString() : null };
}

export function projectTaskCounts(tasks: readonly Task[], id: string) {
  const matches = tasks.filter((task) => task.projectId === id);
  return { completed: matches.filter((task) => task.status === "Done").length, total: matches.length };
}
