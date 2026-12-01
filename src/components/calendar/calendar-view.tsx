"use client";

import Link from "next/link";
import { CalendarDays, ChevronLeft, ChevronRight, CircleCheck, Flag } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { TaskDialog } from "@/components/tasks/task-dialog";
import { calendarDays, formatCalendarDate, localToday, shiftPeriod, type CalendarView as View } from "@/lib/calendar-dates";
import { useProjects } from "@/lib/project-store";
import { saveTask, useTasks } from "@/lib/task-store";
import { useDateFormatter, useSettings } from "@/lib/settings-store";
import { useMembers } from "@/lib/team-store";
import { memberLabel } from "@/lib/team";
import { taskStatuses, type Task } from "@/lib/tasks";

const views = ["Month", "Week", "Agenda"] as const;
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const compactDate = { month: "short", day: "numeric", year: "numeric" } as const;
const fullDate = { weekday: "long", ...compactDate } as const;
const subscribe = (notify: () => void) => {
  const timer = window.setInterval(notify, 60_000);
  return () => window.clearInterval(timer);
};

type CalendarEvent =
  | { kind: "project"; id: string; title: string; due: string }
  | { kind: "task"; id: string; title: string; due: string; task: Task; project: string; assignee: string; overdue: boolean };

function EventItem({ event, detailed, onTask }: {
  event: CalendarEvent;
  detailed?: boolean;
  onTask: (task: Task) => void;
}) {
  const task = event.kind === "task" ? event.task : null;
  return (
    <li className="calendar-event" data-kind={event.kind} data-done={task?.status === "Done"}
      data-overdue={event.kind === "task" && event.overdue}>
      {event.kind === "project" ? (
        <Link href={`/app/projects#project-${encodeURIComponent(event.id)}`} className="calendar-event-title"><Flag aria-hidden /><span><span className="calendar-event-name" title={event.title}>{event.title}</span><small>Project deadline</small></span></Link>
      ) : (
        <button className="calendar-event-title" type="button" onClick={() => onTask(event.task)}>
          {event.task.status === "Done" ? <CircleCheck aria-hidden /> : <CalendarDays aria-hidden />}
          <span><span className="calendar-event-name" title={event.title}>{event.title}</span><small>{event.overdue ? "Overdue task" : event.task.status === "Done" ? "Completed task" : "Task"}</small></span>
        </button>
      )}
      {detailed && event.kind === "task" && <p>{event.project} · {event.assignee} · {event.task.status} · {event.task.priority} priority</p>}
    </li>
  );
}

export function CalendarView() {
  const today = useSyncExternalStore(subscribe, localToday, () => "");
  const [selected, setSelected] = useState("");
  const [view, setView] = useState<View>("Month");
  const [projectId, setProjectId] = useState("");
  const [assignee, setAssignee] = useState("");
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState<Task | null>(null);
  const [notice, setNotice] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const projectFilter = useRef<HTMLSelectElement>(null);
  const projects = useProjects().filter((project) => !project.archived);
  const tasks = useTasks();
  const members = useMembers();
  const anchor = selected || today;
  const { preferences } = useSettings();
  const formatDate = useDateFormatter();
  const days = anchor ? calendarDays(anchor, view, preferences.weekStartsOn) : [];
  const orderedWeekdays = preferences.weekStartsOn === "Sunday" ? ["Sun", ...weekdays.slice(0, -1)] : weekdays;
  const byProject = new Map(projects.map((project) => [project.id, project]));
  const byMember = new Map(members.map((member) => [member.id, member]));
  const events = new Map<string, CalendarEvent[]>();

  function add(event: CalendarEvent) {
    const group = events.get(event.due) ?? [];
    group.push(event);
    events.set(event.due, group);
  }

  for (const project of projects) {
    if (project.due && (!projectId || project.id === projectId)) add({ ...project, kind: "project" });
  }
  for (const task of tasks) {
    const project = byProject.get(task.projectId);
    if (!task.due || !project || projectId && project.id !== projectId ||
        status && task.status !== status || assignee && task.assignee !== (assignee === "unassigned" ? "" : assignee)) continue;
    const person = byMember.get(task.assignee);
    add({ ...task, kind: "task", task, project: project.title, assignee: person ? memberLabel(person) :
      task.assignee ? "Former assignee" : "Unassigned", overdue: Boolean(today && task.status !== "Done" && task.due < today) });
  }

  const inPeriod = days.filter((day) => view !== "Month" || day.slice(0, 7) === anchor.slice(0, 7));
  const count = inPeriod.reduce((total, day) => total + (events.get(day)?.length ?? 0), 0);
  const hasFilters = Boolean(projectId || assignee || status);
  const period = !anchor ? "Calendar dates" : view === "Week"
    ? formatDate(days[0]) + " – " + formatDate(days[6])
    : formatCalendarDate(anchor, { month: "long", year: "numeric" });
  const agendaDays = inPeriod.filter((day) => events.has(day) || view === "Week" || (view === "Month" && day === today));

  return (
    <div className="projects-page calendar-page">
      <header className="projects-heading">
        <div><h1>Calendar</h1><p>See task due dates and project deadlines across the workspace.</p></div>
      </header>
      <section className="dash-panel" aria-label="Workspace calendar">
        <div className="calendar-toolbar">
          <div className="calendar-navigation">
            <button className="project-button" type="button" disabled={!today} onClick={() => setSelected("")}>Today</button>
            <button className="dash-icon-button" type="button" aria-label="Previous period" disabled={!anchor} onClick={() => setSelected(shiftPeriod(anchor, view, -1))}><ChevronLeft aria-hidden /></button>
            <button className="dash-icon-button" type="button" aria-label="Next period" disabled={!anchor} onClick={() => setSelected(shiftPeriod(anchor, view, 1))}><ChevronRight aria-hidden /></button>
            <h2 ref={heading} tabIndex={-1} aria-live="polite">{period}</h2>
          </div>
          <div className="project-filters" role="group" aria-label="Calendar view">
            {views.map((mode) => <button type="button" key={mode} aria-pressed={view === mode} onClick={() => setView(mode)}>{mode}</button>)}
          </div>
        </div>
        <div className="calendar-filters">
          <select ref={projectFilter} aria-label="Filter by project" value={projectId} onChange={(e) => setProjectId(e.target.value)}><option value="">All projects</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}</select>
          <select aria-label="Filter by assignee" value={assignee} onChange={(e) => setAssignee(e.target.value)}><option value="">All assignees</option><option value="unassigned">Unassigned</option>{members.filter((person) => person.status === "Active" || tasks.some((task) => task.assignee === person.id)).map((person) => <option key={person.id} value={person.id}>{memberLabel(person)}</option>)}</select>
          <select aria-label="Filter by task status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All task statuses</option>{taskStatuses.map((entry) => <option key={entry}>{entry}</option>)}</select>
          {hasFilters && <button className="project-button" type="button" onClick={() => { setProjectId(""); setAssignee(""); setStatus(""); projectFilter.current?.focus(); }}>Clear filters</button>}
          <p aria-live="polite">{count} {count === 1 ? "deadline" : "deadlines"}</p>
        </div>
        {anchor && count === 0 && <p className="calendar-empty">{hasFilters ? "No deadlines match these filters in this period." : "No deadlines in this period."}</p>}
        {view !== "Agenda" && days.length > 0 && (
          <div className="calendar-grid" data-view={view}>
            {orderedWeekdays.map((day) => <p className="calendar-weekday" key={day}>{day}</p>)}
            {days.map((day) => {
              const outside = view === "Month" && day.slice(0, 7) !== anchor.slice(0, 7);
              const items = outside ? [] : events.get(day) ?? [];
              const visible = view === "Month" ? items.slice(0, 2) : items;
              return <section key={day} className="calendar-cell" data-date={day} data-outside={outside} aria-label={formatCalendarDate(day, fullDate)}>
                <time dateTime={day} aria-current={day === today ? "date" : undefined}>{Number(day.slice(-2))}</time>
                {visible.length > 0 && <ul>{visible.map((event) => <EventItem key={event.kind + event.id} event={event} onTask={setEditing} />)}</ul>}
                {visible.length < items.length && <details><summary>+{items.length - visible.length} more</summary><ul>{items.slice(visible.length).map((event) => <EventItem key={event.kind + event.id} event={event} onTask={setEditing} />)}</ul></details>}
              </section>;
            })}
          </div>
        )}
        <div className={view === "Agenda" ? "calendar-agenda" : "calendar-agenda calendar-mobile-agenda"}>
          {agendaDays.map((day) => (
            <section className="calendar-agenda-day" key={day}>
              <h3><time dateTime={day} aria-current={day === today ? "date" : undefined}>{formatCalendarDate(day, { weekday: "short" })} {formatDate(day)}</time>{day === today && <span>Today</span>}</h3>
              {events.has(day) ? <ul>{events.get(day)?.map((event) => <EventItem key={event.kind + event.id} event={event} onTask={setEditing} detailed />)}</ul> : <p>No deadlines</p>}
            </section>
          ))}
        </div>
      </section>
      <p className="project-notice" role="status">{notice}</p>
      {editing && <TaskDialog task={editing} projects={projects} onClose={() => {
        setEditing(null);
        if (!document.activeElement?.closest(".calendar-page")) heading.current?.focus();
      }} onSave={(fields) => {
        if (!saveTask(fields, editing.id)) return false;
        setNotice("Task updated.");
        return true;
      }} />}
    </div>
  );
}
