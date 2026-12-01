import type { Metadata } from "next";
import { SettingsView } from "@/components/settings/settings-view";
import "../projects/projects.css";
import "./settings.css";

export const metadata: Metadata = { title: "Settings | Vault" };

export default function SettingsPage() {
  return <SettingsView />;
}
