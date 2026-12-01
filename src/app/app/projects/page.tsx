import type { Metadata } from "next";
import { ProjectsView } from "@/components/projects/projects-view";
import "./projects.css";

export const metadata: Metadata = { title: "Projects | Vault" };

export default function ProjectsPage() {
  return <ProjectsView />;
}
