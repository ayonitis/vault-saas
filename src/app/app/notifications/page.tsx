import type { Metadata } from "next";
import { NotificationsView } from "@/components/notifications/notifications-view";
import "../projects/projects.css";
import "./notifications.css";

export const metadata: Metadata = { title: "Notifications | Vault" };

export default function NotificationsPage() {
  return <NotificationsView />;
}
