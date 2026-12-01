export const notificationCategories = ["Tasks", "Projects", "Team", "Deadlines"] as const;
export type NotificationCategory = (typeof notificationCategories)[number];
export const notificationRoutes = { task: "/app/tasks", project: "/app/projects", member: "/app/team" } as const;

export type WorkspaceNotification = {
  id: string;
  title: string;
  description: string;
  category: NotificationCategory;
  createdAt: string;
  read: boolean;
  related?: { type: keyof typeof notificationRoutes; id: string };
};
