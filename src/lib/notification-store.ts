"use client";

import { createBrowserStore } from "./browser-store";
import { sampleNotifications } from "./notification-sample";
import { notificationCategories, notificationRoutes, type WorkspaceNotification } from "./notifications";

function isNotification(value: unknown): value is WorkspaceNotification {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  if (typeof item.id !== "string" || !item.id || typeof item.title !== "string" ||
      typeof item.description !== "string" || !notificationCategories.some((category) => category === item.category) ||
      typeof item.createdAt !== "string" || Number.isNaN(Date.parse(item.createdAt)) || typeof item.read !== "boolean") return false;
  if (item.related === undefined) return true;
  if (!item.related || typeof item.related !== "object") return false;
  const related = item.related as Record<string, unknown>;
  return typeof related.type === "string" && Object.hasOwn(notificationRoutes, related.type) &&
    typeof related.id === "string" && related.id.length > 0;
}

const inbox = createBrowserStore("vault.notifications.v1", sampleNotifications, (value): value is WorkspaceNotification[] =>
  Array.isArray(value) && value.every(isNotification) && new Set(value.map((item) => item.id)).size === value.length,
);

export const useNotifications = inbox.useRecords;
export const unreadCount = (items: readonly WorkspaceNotification[]) => items.filter((item) => !item.read).length;

export function setNotificationRead(id: string, read: boolean) {
  return inbox.update((items) => items.map((item) => item.id === id ? { ...item, read } : item));
}

export function markAllNotificationsRead() {
  return inbox.update((items) => items.map((item) => item.read ? item : { ...item, read: true }));
}

export function clearNotificationHistory() {
  return inbox.update(() => []);
}
