export const projectStatuses = ["On track", "At risk", "Completed"] as const;
export type ProjectStatus = (typeof projectStatuses)[number];
export type ProjectMember = { id?: string; name: string; initials: string };

export type ProjectFields = {
  title: string;
  description: string;
  due: string;
  status: ProjectStatus;
};

export type Project = ProjectFields & {
  id: string;
  archived: boolean;
  completed: number;
  total: number;
  team: ProjectMember[];
};

export function isProjectStatus(value: unknown): value is ProjectStatus {
  return projectStatuses.some((status) => status === value);
}
