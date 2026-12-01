"use client";

import Link from "next/link";
import { Check, CircleAlert, Plus } from "lucide-react";
import { useSyncExternalStore } from "react";
import { activity } from "@/lib/dashboard-sample";
import { useProjects } from "@/lib/project-store";
import { useDateFormatter, useSettings } from "@/lib/settings-store";
import { addDays, localToday, startOfWeek } from "@/lib/calendar-dates";
import { useMembers } from "@/lib/team-store";
import { projectMemberId } from "@/lib/team-sample";
import { currentMemberId, memberLabel } from "@/lib/team";
import { useTasks } from "@/lib/task-store";
import { projectTaskCounts } from "@/lib/tasks";

function Avatar({ person }: { person: { name: string; initials: string } }) {
  return <span className="dash-avatar" role="img" aria-label={person.name} title={person.name}>{person.initials}</span>;
}

function Status({ value }: { value: string }) {
  return <span className="dash-status" data-status={value}>{value === "Done" && <Check aria-hidden />}{value}</span>;
}

function subscribeToDate(listener: () => void) {
  const timer = window.setInterval(listener, 60_000);
  return () => window.clearInterval(timer);
}

export default function DashboardPage() {
  const projects = useProjects();
  const { workspace, preferences } = useSettings();
  const formatDate = useDateFormatter();
  const tasks = useTasks();
  const members = useMembers();
  const currentMember = members.find((member) => member.id === currentMemberId);
  const firstName = currentMember?.name.split(/\s+/)[0];
  const today = useSyncExternalStore(subscribeToDate, localToday, () => "2026-11-30");
  const recent = projects.filter((project) => !project.archived);
  const active = recent.filter((project) => project.status !== "Completed");
  const onTrack = active.filter((project) => project.status === "On track").length;
  const atRisk = active.length - onTrack;
  const workspaceTasks = tasks.filter((task) => recent.some((project) => project.id === task.projectId));
  const visibleTasks = workspaceTasks.filter((task) => task.assignee === currentMemberId);
  const weekStart = startOfWeek(today, preferences.weekStartsOn);
  const weekEnd = addDays(weekStart, 7);
  const completedThisWeek = workspaceTasks.filter((task) => {
    if (!task.completedAt) return false;
    const day = localToday(new Date(task.completedAt));
    return day >= weekStart && day < weekEnd;
  }).length;
  const overdue = workspaceTasks.filter((task) => task.status !== "Done" && task.due && task.due < today).length;
  const dashboardMetrics = [
    { label: "Active projects", value: active.length, note: `${onTrack} on track · ${atRisk} at risk` },
    { label: "Tasks in progress", value: workspaceTasks.filter((task) => task.status === "In progress").length, note: "Across current projects" },
    { label: "Completed this week", value: completedThisWeek, note: "Across the workspace" },
    { label: "Overdue tasks", value: overdue, note: overdue ? "Awaiting action" : "No overdue tasks" },
  ];
  const projectTitle = (id: string) => projects.find((project) => project.id === id)?.title ?? "Project";
  return (
    <>
      <div className="dash-welcome">
        <div>
          <p className="dash-context">{workspace.name} <span aria-hidden>·</span> <time dateTime={today}>{formatDate(today)}</time></p>
          <h1>Good morning{firstName ? `, ${firstName}` : ""}</h1>
          <p>Review project progress, upcoming handoffs, and the work assigned to you.</p>
        </div>
        <div className="dash-create">
          <Link href="/app/projects"><Plus aria-hidden />Manage projects</Link>
        </div>
      </div>

      <section aria-label="Workspace summary" className="dash-metrics">
        {dashboardMetrics.map(({ label, value, note }) => (
          <div className="dash-metric" key={label}>
            <h2>{label}</h2><strong>{value}</strong><p>{label === "Overdue tasks" && <CircleAlert aria-hidden />}{note}</p>
          </div>
        ))}
      </section>

      <section className="dash-panel" aria-labelledby="projects-heading">
        <div className="dash-panel-heading"><div><h2 id="projects-heading">Recent projects</h2><p>Shared work across {workspace.name}</p></div><span>{active.length} active</span></div>
        <ul className="dash-projects">
          {recent.map((project) => {
            const { completed, total } = projectTaskCounts(tasks, project.id);
            return (
              <li key={project.id}>
                <div className="dash-record"><h3>{project.title}</h3><p>{project.description || "No description"}</p></div>
                <div className="dash-project-progress" data-status={project.status}>
                  <span>{completed} of {total} tasks</span>
                  <progress aria-label={`${project.title} completion`} value={completed} max={total || 1} />
                </div>
                <div className="dash-project-date"><Status value={project.status} /><span>{project.due ? `Due ${formatDate(project.due)}` : "No due date"}</span></div>
                <div className="dash-team" aria-label="Assigned team">{project.team.map((reference) => { const person = members.find((member) => member.id === projectMemberId(reference)); return <Avatar key={reference.id ?? reference.initials} person={person ? { ...person, name: memberLabel(person) } : reference} />; })}</div>
              </li>
            );
          })}
        </ul>
        {recent.length === 0 && <p className="dash-panel-heading">No projects in the workspace.</p>}
      </section>

      <div className="dash-lower">
        <section className="dash-panel" aria-labelledby="tasks-heading">
          <div className="dash-panel-heading"><div><h2 id="tasks-heading">My Tasks</h2><p>Assigned to {currentMember ? memberLabel(currentMember) : "sample user"}</p></div><span>{visibleTasks.length} tasks</span></div>
          {!visibleTasks.length && <p className="dash-panel-heading">No tasks assigned to you.</p>}
          <ul className="dash-tasks">
            {visibleTasks.map((task) => (
              <li key={task.id}>
                <div className="dash-record"><h3>{task.title}</h3><p>{projectTitle(task.projectId)}</p></div>
                <div className="dash-task-meta"><span>{task.priority} priority</span><span>{task.due ? `Due ${formatDate(task.due)}` : "No due date"}</span></div>
                <Status value={task.status} />
              </li>
            ))}
          </ul>
        </section>

        <section className="dash-panel" aria-labelledby="activity-heading">
          <div className="dash-panel-heading"><div><h2 id="activity-heading">Recent activity</h2><p>Updates from the workspace</p></div></div>
          <ul className="dash-activity">
            {activity.map(({ personId, action, projectId, time }) => {
              const person = members.find((member) => member.id === personId);
              return (
              <li key={action}><span className="dash-avatar" aria-hidden>{person?.initials ?? "?"}</span><div><p><strong>{person ? memberLabel(person) : "Former member"}</strong> {action}</p><p>{projectTitle(projectId)} <span aria-hidden>·</span> {time}</p></div></li>
                );
            })}
          </ul>
        </section>
      </div>
    </>
  );
}
