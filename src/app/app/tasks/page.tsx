import type { Metadata } from "next";
import { TasksView } from "@/components/tasks/tasks-view";
import "../projects/projects.css";
import "./tasks.css";

export const metadata: Metadata = { title: "My Tasks | Vault" };

export default function TasksPage() {
  return <TasksView />;
}
