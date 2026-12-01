"use client";

import Link from "next/link";
import { Check, GripVertical, Plus } from "lucide-react";
import { useRef, useState, useSyncExternalStore, type DragEvent } from "react";
import { useMembers } from "@/lib/team-store";
import { memberLabel, type TeamMember } from "@/lib/team";
import { useProjects } from "@/lib/project-store";
import { localToday } from "@/lib/calendar-dates";
import type { Project } from "@/lib/projects";
import { useDateFormatter } from "@/lib/settings-store";
import { changeTaskStatus, saveTask, useTasks } from "@/lib/task-store";
import { isTaskStatus, taskPriorities, taskStatuses, type Task, type TaskStatus } from "@/lib/tasks";
import { TaskDialog } from "./task-dialog";

const transferType = "application/x-vault-task";
const laneEmpty: Record<TaskStatus, string> = {
  "To do": "Nothing waiting to start",
  "In progress": "Nothing in progress",
  Done: "Nothing completed yet",
};

const noSubscription = () => () => {};


function BoardCard({ task, project, member, today, onEdit, onMove, onDragStart, onDragEnd }: {
  task: Task;
  project?: Project;
  member?: TeamMember;
  today: string;
  onEdit: () => void;
  onMove: (status: TaskStatus) => void;
  onDragStart: (event: DragEvent<HTMLElement>) => void;
  onDragEnd: () => void;
}) {
  const editable = Boolean(project && !project.archived);
  const formatDate = useDateFormatter();
  const overdue = task.status !== "Done" && !!today && Boolean(task.due && task.due < today);

  return (
    <li>
      <article className="board-card" draggable={editable} onDragStart={onDragStart} onDragEnd={onDragEnd}>
        <div className="board-card-top">
          <div className="board-record">
            <h3>{editable ? <button type="button" onClick={onEdit} aria-label={`Edit ${task.title}`}>{task.title}</button> : task.title}</h3>
            <p>{project ? project.title + (project.archived ? " · Archived project" : "") : "Project unavailable"}</p>
          </div>
          {editable && <GripVertical className="board-grip" aria-hidden />}
        </div>
        <div className="board-card-meta">
          <span className="board-priority" data-priority={task.priority}>{task.priority} priority</span>
          {task.due ? <time dateTime={task.due} data-overdue={overdue}>{overdue ? "Overdue · " : "Due "}{formatDate(task.due)}</time> : <span>No due date</span>}
        </div>
        <div className="board-card-foot">
          {member ? <span className="dash-avatar" role="img" aria-label={memberLabel(member)} title={memberLabel(member)}>{member.initials}</span> : <span>{task.assignee ? "Former assignee" : "Unassigned"}</span>}
          {editable ? <select aria-label={`Move ${task.title} to status`} value="" onChange={(event) => {
            const status = event.target.value;
            if (isTaskStatus(status)) onMove(status);
          }}>
            <option value="" disabled>Move to…</option>
            {taskStatuses.filter((status) => status !== task.status).map((status) => <option key={status}>{status}</option>)}
          </select> : <span>Read only</span>}
        </div>
      </article>
    </li>
  );
}

export function BoardView() {
  const tasks = useTasks();
  const members = useMembers();
  const projects = useProjects();
  const today = useSyncExternalStore(noSubscription, localToday, () => "");
  const available = projects.filter((project) => !project.archived);
  const byId = new Map(projects.map((project) => [project.id, project]));
  const [projectId, setProjectId] = useState("");
  const [priority, setPriority] = useState("");
  const [assignee, setAssignee] = useState("");
  const [dialog, setDialog] = useState<{ task: Task | null } | null>(null);
  const [notice, setNotice] = useState("");
  const [destination, setDestination] = useState<TaskStatus | null>(null);
  const dragging = useRef<string | null>(null);
  const laneHeadings = useRef<Partial<Record<TaskStatus, HTMLHeadingElement | null>>>({});
  const filterControl = useRef<HTMLSelectElement>(null);

  const filtered = tasks.filter((task) =>
    (!projectId || task.projectId === projectId) && (!priority || task.priority === priority) &&
    (!assignee || task.assignee === (assignee === "unassigned" ? "" : assignee)),
  );
  const hasFilters = Boolean(projectId || priority || assignee);

  function clearFilters() {
    setProjectId("");
    setPriority("");
    setAssignee("");
  }

  function move(task: Task, status: TaskStatus, focus = false) {
    if (task.status === status) return;
    if (!changeTaskStatus(task.id, status)) {
      setNotice("Task could not be moved. Check project availability and browser storage.");
      return;
    }
    if (focus) laneHeadings.current[status]?.focus();
    setNotice(`${task.title} moved to ${status}.`);
  }

  function endDrag() {
    dragging.current = null;
    setDestination(null);
  }

  function drop(event: DragEvent<HTMLElement>, status: TaskStatus) {
    event.preventDefault();
    const id = event.dataTransfer.getData(transferType);
    const task = id && id === dragging.current ? tasks.find((entry) => entry.id === id) : undefined;
    endDrag();
    if (task) move(task, status);
  }

  return (
    <div className="projects-page tasks-page board-page">
      <header className="projects-heading">
        <div><h1>Board</h1><p>Move tasks from To do through In progress to Done.</p></div>
        <button type="button" className="project-button project-primary" disabled={!available.length} onClick={() => setDialog({ task: null })}><Plus aria-hidden /> New task</button>
      </header>
      {!available.length && <p className="task-project-notice">To create a task, first add a project in <Link href="/app/projects">Projects</Link>.</p>}
      <div className="dash-panel board-toolbar">
        <div className="task-select-filters">
          <select ref={filterControl} aria-label="Filter by project" value={projectId} onChange={(event) => setProjectId(event.target.value)}>
            <option value="">All projects</option>
            {projects.map((project) => <option key={project.id} value={project.id}>{project.title}{project.archived ? " (Archived)" : ""}</option>)}
          </select>
          <select aria-label="Filter by priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="">All priorities</option>
            {taskPriorities.map((entry) => <option key={entry}>{entry}</option>)}
          </select>
          <select aria-label="Filter by assignee" value={assignee} onChange={(event) => setAssignee(event.target.value)}>
            <option value="">All assignees</option><option value="unassigned">Unassigned</option>
            {members.filter((member) => member.status === "Active" || tasks.some((task) => task.assignee === member.id)).map((member) => <option key={member.id} value={member.id}>{memberLabel(member)}</option>)}
          </select>
        </div>
        <div className="board-filter-meta">
          <p aria-live="polite">{filtered.length} {filtered.length === 1 ? "task" : "tasks"}</p>
          {hasFilters && <button type="button" onClick={() => { clearFilters(); filterControl.current?.focus(); }}>Clear filters</button>}
        </div>
      </div>
      {hasFilters && !filtered.length && <p className="board-no-results">No tasks match these filters.</p>}
      <div className="board-lanes">
        {taskStatuses.map((status, index) => {
          const lane = filtered.filter((task) => task.status === status);
          const headingId = `board-lane-${index}`;
          return (
            <section key={status} className="board-lane" data-stage={status} data-destination={destination === status}
              aria-labelledby={headingId}
              onDragOver={(event) => {
                if (!dragging.current || !event.dataTransfer.types.includes(transferType)) return;
                if (lane.some((task) => task.id === dragging.current)) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                setDestination(status);
              }}
              onDragLeave={(event) => {
                if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
                  setDestination((current) => current === status ? null : current);
                }
              }}
              onDrop={(event) => drop(event, status)}>
              <header className="board-lane-header">
                <h2 id={headingId} tabIndex={-1} ref={(node) => { laneHeadings.current[status] = node; }}>
                  {status === "Done" && <Check aria-hidden />}{status}
                </h2>
                <span aria-label={`${lane.length} ${lane.length === 1 ? "task" : "tasks"}`}>{lane.length}</span>
              </header>
              {lane.length ? <ul className="board-card-list">{lane.map((task) => (
                <BoardCard key={task.id} task={task} project={byId.get(task.projectId)} member={members.find((member) => member.id === task.assignee)} today={today}
                  onEdit={() => setDialog({ task })} onMove={(next) => move(task, next, true)}
                  onDragStart={(event) => {
                    const project = byId.get(task.projectId);
                    if (!project || project.archived) { event.preventDefault(); return; }
                    dragging.current = task.id;
                    event.dataTransfer.effectAllowed = "move";
                    event.dataTransfer.setData(transferType, task.id);
                  }}
                  onDragEnd={endDrag} />
              ))}</ul> : <p className="board-lane-empty">{hasFilters ? "No matching tasks" : laneEmpty[status]}</p>}
            </section>
          );
        })}
      </div>
      <p className="project-notice" role="status">{notice}</p>
      {dialog && <TaskDialog task={dialog.task} projects={available} onClose={() => {
        if (!document.activeElement?.closest('.board-page')) filterControl.current?.focus();
        setDialog(null);
      }} onSave={(fields) => {
        if (!saveTask(fields, dialog.task?.id)) return false;
        clearFilters();
        setNotice(dialog.task ? "Task updated." : "Task created.");
        return true;
      }} />}
    </div>
  );
}
