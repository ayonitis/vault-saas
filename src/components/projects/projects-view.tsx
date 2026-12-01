"use client";

import { Ellipsis, Plus, Search } from "lucide-react";
import { useRef, useState } from "react";
import { updateProjects, useProjects } from "@/lib/project-store";
import { useDateFormatter } from "@/lib/settings-store";
import { projectStatuses, type Project, type ProjectFields, type ProjectStatus } from "@/lib/projects";
import { useMembers } from "@/lib/team-store";
import { projectMemberId } from "@/lib/team-sample";
import { memberLabel, type TeamMember } from "@/lib/team";
import { useTasks } from "@/lib/task-store";
import { projectTaskCounts } from "@/lib/tasks";
import { ProjectDialog, type ProjectDialogAction } from "./project-dialog";

type Filter = "All" | ProjectStatus;
const filters: readonly Filter[] = ["All", ...projectStatuses];

function ProjectActions({ project, onAction }: { project: Project; onAction: (action: ProjectDialogAction) => void }) {
  const details = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  function choose(kind: "edit" | "archive") {
    if (details.current) details.current.open = false;
    trigger.current?.focus();
    onAction({ kind, project });
  }

  return (
    <details ref={details} name="project-actions" className="project-actions"
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          trigger.current?.focus();
        }
      }}>
      <summary ref={trigger} className="dash-icon-button" aria-label={`Actions for ${project.title}`}><Ellipsis aria-hidden /></summary>
      <div className="project-action-panel">
        <button type="button" onClick={() => choose("edit")}>Edit project</button>
        <button type="button" onClick={() => choose("archive")}>Archive project</button>
      </div>
    </details>
  );
}

function ProjectRow({ project, counts, members, onAction }: { project: Project; counts: ReturnType<typeof projectTaskCounts>; members: readonly TeamMember[]; onAction: (action: ProjectDialogAction) => void }) {
  const formatDate = useDateFormatter();
  return (
    <li className="project-row" id={`project-${project.id}`} tabIndex={-1}>
      <div className="project-record"><h2>{project.title}</h2>{project.description && <p>{project.description}</p>}</div>
      <div className="dash-project-progress project-progress" data-status={project.status}>
        <span>{counts.total ? `${counts.completed} of ${counts.total} tasks` : "No tasks yet"}</span>
        <progress aria-label={`${project.title} completion`} value={counts.completed} max={counts.total || 1} />
      </div>
      <span className="dash-status project-status" data-status={project.status}>{project.status}</span>
      <span className="project-due">{project.due ? <time dateTime={project.due}>Due {formatDate(project.due)}</time> : "No due date"}</span>
      <div className="dash-team project-team" aria-label="Assigned team">
        {project.team.length ? project.team.map((reference) => {
          const current = members.find((member) => member.id === projectMemberId(reference));
          const person = current ?? reference;
          const label = current ? memberLabel(current) : reference.name;
          return (
          <span key={reference.id ?? reference.name} className="dash-avatar" role="img" aria-label={label} title={label}>{person.initials}</span>
          );
        }) : <span>Unassigned</span>}
      </div>
      <div className="project-row-action">
        {!project.archived && <ProjectActions project={project} onAction={onAction} />}
      </div>
    </li>
  );
}

export function ProjectsView() {
  const projects = useProjects();
  const tasks = useTasks();
  const members = useMembers();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [archived, setArchived] = useState(false);
  const [action, setAction] = useState<ProjectDialogAction | null>(null);
  const [notice, setNotice] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const queryText = query.trim().toLowerCase();
  const archivedCount = projects.filter((project) => project.archived).length;
  const visible = projects.filter((project) => project.archived === archived &&
    (filter === "All" || project.status === filter) &&
    (project.title.toLowerCase().includes(queryText) || project.description.toLowerCase().includes(queryText)));

  function save(fields?: ProjectFields) {
    if (!action) return false;
    const id = "project" in action ? action.project.id : null;
    const existing = id === null || projects.some((project) => project.id === id && !project.archived);
    if (!existing) return false;
    const saved = updateProjects((current) => {
      if (action.kind === "create" && fields) {
        return [{ ...fields, id: crypto.randomUUID(), completed: 0, total: 0, team: [], archived: false }, ...current];
      }
      if (!current.some((project) => project.id === id && !project.archived)) throw new Error("Project unavailable");
      return current.map((project) => project.id === id ?
        (action.kind === "archive" ? { ...project, archived: true } : { ...project, ...fields }) : project);
    });
    if (!saved) return false;
    setNotice(action.kind === "archive" ? "Project archived." : action.kind === "edit" ? "Project updated." : "Project created.");
    if (action.kind !== "archive") {
      setArchived(false);
      setQuery("");
      setFilter("All");
    }
    return true;
  }

  return (
    <div className="projects-page">
      <header className="projects-heading">
        <div><h1>Projects</h1><p>Manage project deadlines, track progress, and see who’s on each team.</p></div>
        <button type="button" className="project-button project-primary" onClick={() => setAction({ kind: "create" })}><Plus aria-hidden /> New project</button>
      </header>
      <section className="dash-panel project-directory" aria-label="Project directory">
        <div className="project-toolbar">
          <label className="project-search"><Search aria-hidden /><input ref={search} type="search" placeholder="Search projects" aria-label="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <div className="project-filters" role="group" aria-label="Filter by status">
            {filters.map((status) => <button type="button" key={status} aria-pressed={filter === status} onClick={() => setFilter(status)}>{status}</button>)}
          </div>
        </div>
        <div className="project-list-meta">
          <p aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"}{archived ? " archived" : ""}</p>
          <button type="button" onClick={() => { setArchived((value) => !value); setFilter("All"); setQuery(""); }}>{archived ? "Back to projects" : `Archived (${archivedCount})`}</button>
        </div>
        {visible.length ? <ul className="project-list">{visible.map((project) => <ProjectRow key={project.id} project={project} counts={projectTaskCounts(tasks, project.id)} members={members} onAction={setAction} />)}</ul> : (
          <div className="project-empty">
            <h2>{queryText || filter !== "All" ? "No matching projects" : archived ? "No archived projects" : "No projects yet"}</h2>
            {queryText || filter !== "All" ? <><p>Try another search or clear the filters.</p><button className="project-button" type="button" onClick={() => { setQuery(""); setFilter("All"); search.current?.focus(); }}>Clear filters</button></> :
              <p>{archived ? "Projects you archive will appear here." : "Use New project to add work to this workspace."}</p>}
          </div>
        )}
      </section>
      <p className="project-notice" role="status">{notice}</p>
      {action && <ProjectDialog action={action} onSave={save} onClose={() => {
        if (action.kind === "archive" && !document.activeElement?.closest(".projects-page")) search.current?.focus();
        setAction(null);
      }} />}
    </div>
  );
}
