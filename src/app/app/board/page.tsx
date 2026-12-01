import type { Metadata } from "next";
import { BoardView } from "@/components/tasks/board-view";
import "../projects/projects.css";
import "../tasks/tasks.css";
import "./board.css";

export const metadata: Metadata = { title: "Board | Vault" };

export default function BoardPage() {
  return <BoardView />;
}
