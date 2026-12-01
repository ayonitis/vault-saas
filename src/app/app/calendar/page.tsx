import type { Metadata } from "next";
import { CalendarView } from "@/components/calendar/calendar-view";
import "../projects/projects.css";
import "./calendar.css";

export const metadata: Metadata = { title: "Calendar | Vault" };

export default function CalendarPage() {
  return <CalendarView />;
}
