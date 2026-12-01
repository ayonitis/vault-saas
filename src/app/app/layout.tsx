import type { Metadata } from "next";
import { ApplicationShell } from "@/components/dashboard/application-shell";
import "./dashboard.css";

export const metadata: Metadata = {
  title: "Overview | Vault",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <ApplicationShell>{children}</ApplicationShell>;
}
