import type { Metadata } from "next";
import { TeamView } from "@/components/team/team-view";
import "../projects/projects.css";
import "./team.css";

export const metadata: Metadata = { title: "Team | Vault" };

export default function TeamPage() {
  return <TeamView />;
}
