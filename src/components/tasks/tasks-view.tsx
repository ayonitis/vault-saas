"use client";

import Link from "next/link";
import { Check, Ellipsis, Plus, Search } from "lucide-react";
import { useRef, useState } from "react";
import { useMembers } from "@/lib/team-store";
import { memberLabel, type TeamMember } from "@/lib/team";
import { useProjects } from "@/lib/project-store";
import type { Project } from "@/lib/projects";
import { useDateFormatter } from "@/lib/settings-store";
import { changeTaskStatus, saveTask, useTasks } from "@/lib/task-store";
import { isTaskStatus, taskPriorities, taskStatuses, type Task, type TaskStatus } from "@/lib/tasks";
import { TaskDialog } from "./task-dialog";

const statusFilters = ["All", ...taskStatuses] as const;

function TaskRow({ task, project, member, edit, change }: {
  task: Task;
  project: Project | undefined;
  member?: TeamMember;
  edit: () => void;
  change: (status: TaskStatus) => void;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const available = project && !project.archived;

  const formatDate = useDateFormatter();

  function closeMenu() {
    if (menu.current) menu.current.open = false;
    trigger.current?.focus();
  }

  return (
    <li className="task-row" id={`task-${task.id}`}>
      <div className="project-record task-record">
        <h2>{task.title}</h2>
        <p>{project ? project.title + (project.archived ? " · Archived project" : "") : "Project unavailable"}</p>
      </div>
      <div className="task-assignee">{member ? <><span className="dash-avatar" aria-hidden>{member.initials}</span><span>{memberLabel(member)}</span></> : <span>{task.assignee ? "Former assignee" : "Unassigned"}</span>}</div>
      <span className="task-priority" data-priority={task.priority}>{task.priority} priority</span>
      <span className="task-due">{task.due ? <time dateTime={task.due}>Due {formatDate(task.due)}</time> : "No due date"}</span>
      <div className="task-state" data-status={task.status}>
        {available ? <>{task.status === "Done" && <Check className="task-done-mark" aria-hidden />}<select aria-label={`Status for ${task.title}`} value={task.status} onChange={(event) => {
          const status = event.target.value;
          if (isTaskStatus(status)) change(status);
        }}>{taskStatuses.map((status) => <option key={status}>{status}</option>)}</select></> :
          <span className="dash-status">{task.status === "Done" && <Check aria-hidden />}{task.status}</span>}
      </div>
      {available && <details ref={menu} className="project-actions task-actions" name="task-actions"
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}
        onKeyDown={(event) => { if (event.key === "Escape" && event.currentTarget.open) closeMenu(); }}>
        <summary ref={trigger} className="dash-icon-button" aria-label={`Actions for ${task.title}`}><Ellipsis aria-hidden /></summary>
        <div className="project-action-panel">
          <button type="button" onClick={() => { closeMenu(); edit(); }}>Edit task</button>
          <button type="button" onClick={() => { closeMenu(); change(task.status === "Done" ? "To do" : "Done"); }}>{task.status === "Done" ? "Reopen task" : "Mark done"}</button>
        </div>
      </details>}
    </li>
  );
}

export function TasksView() {
  const tasks = useTasks();
  const members = useMembers();
  const projects = useProjects();
  const available = projects.filter((project) => !project.archived);
  const byId = new Map(projects.map((project) => [project.id, project]));
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof statusFilters)[number]>("All");
  const [priority, setPriority] = useState("");
  const [projectId, setProjectId] = useState("");
  const [dialog, setDialog] = useState<{ task: Task | null } | null>(null);
  const [notice, setNotice] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const queryText = query.trim().toLowerCase();
  const hasFilters = Boolean(queryText || status !== "All" || priority || projectId);
  const visible = tasks.filter((task) =>
    (status === "All" || task.status === status) &&
    (!priority || task.priority === priority) &&
    (!projectId || task.projectId === projectId) &&
    (task.title.toLowerCase().includes(queryText) || task.description.toLowerCase().includes(queryText) ||
      (byId.get(task.projectId)?.title ?? "").toLowerCase().includes(queryText)),
  );

  function clearFilters() {
    setQuery("");
    setStatus("All");
    setPriority("");
    setProjectId("");
  }

  return (
    <div className="projects-page tasks-page">
      <header className="projects-heading">
        <div><h1>My Tasks</h1><p>Track work by project, assignee, and status.</p></div>
        <button type="button" className="project-button project-primary" disabled={!available.length} onClick={() => setDialog({ task: null })}><Plus aria-hidden /> New task</button>
      </header>
      {!available.length && <p className="task-project-notice">To create a task, first add a project in <Link href="/app/projects">Projects</Link>.</p>}
      <section className="dash-panel project-directory" aria-label="Workspace task list">
        <div className="project-toolbar task-toolbar">
          <label className="project-search"><Search aria-hidden /><input ref={search} type="search" placeholder="Search tasks" aria-label="Search tasks" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <div className="project-filters" role="group" aria-label="Filter by status">
            {statusFilters.map((entry) => <button type="button" key={entry} aria-pressed={status === entry} onClick={() => setStatus(entry)}>{entry}</button>)}
          </div>
          <div className="task-select-filters">
            <select aria-label="Filter by priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="">All priorities</option>{taskPriorities.map((entry) => <option key={entry}>{entry}</option>)}
            </select>
            <select aria-label="Filter by project" value={projectId} onChange={(event) => setProjectId(event.target.value)}>
              <option value="">All projects</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.title}{project.archived ? " (Archived)" : ""}</option>)}
            </select>
          </div>
        </div>
        <div className="project-list-meta">
          <p aria-live="polite">{visible.length} {visible.length === 1 ? "task" : "tasks"}</p>
          {hasFilters && <button type="button" onClick={() => { clearFilters(); search.current?.focus(); }}>Clear filters</button>}
        </div>
        {visible.length ? <ul className="project-list">{visible.map((task) => (
          <TaskRow key={task.id} task={task} project={byId.get(task.projectId)} member={members.find((member) => member.id === task.assignee)}
            edit={() => setDialog({ task })}
            change={(next) => {
              const saved = changeTaskStatus(task.id, next);
              setNotice(saved ? `${task.title}: ${next}.` : "Task status could not be saved in this browser.");
              if (saved && status !== "All" && status !== next) search.current?.focus();
            }} />
        ))}</ul> : <div className="project-empty">
          <h2>{hasFilters ? "No matching tasks" : "No tasks yet"}</h2>
          <p>{hasFilters ? "Try a different search or clear the filters." : "Use New task to add work to a project."}</p>
        </div>}
      </section>
      <p className="project-notice" role="status">{notice}</p>
      {dialog && <TaskDialog task={dialog.task} projects={available} onClose={() => setDialog(null)} onSave={(fields) => {
        if (!saveTask(fields, dialog.task?.id)) return false;
        clearFilters();
        setNotice(dialog.task ? "Task updated." : "Task created.");
        return true;
      }} />}
    </div>
  );
}
