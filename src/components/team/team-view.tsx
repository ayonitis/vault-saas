"use client";

import { Ellipsis, Search, UserPlus } from "lucide-react";
import { useRef, useState } from "react";
import { useProjects } from "@/lib/project-store";
import { useDateFormatter } from "@/lib/settings-store";
import { useTasks } from "@/lib/task-store";
import { memberRoles, memberStatuses, protectsOwner, type TeamMember } from "@/lib/team";
import { projectMemberId } from "@/lib/team-sample";
import { useMembers } from "@/lib/team-store";
import { TeamDialog, type TeamAction } from "./team-dialog";

function MemberActions({ member, open }: { member: TeamMember; open: (action: TeamAction) => void }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
    trigger.current?.focus();
  }
  return (
    <details ref={menu} className="project-actions team-menu" name="team-actions"
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}
      onKeyDown={(event) => { if (event.key === "Escape" && event.currentTarget.open) close(); }}>
      <summary ref={trigger} className="dash-icon-button" aria-label={`Actions for ${member.name}`}><Ellipsis aria-hidden /></summary>
      <div className="project-action-panel">
        {([["details", "View details"], ["role", "Change role"], ["remove", "Remove member"]] as const).map(([kind, label]) => (
          <button key={kind} type="button" onClick={() => { close(); open({ kind, id: member.id }); }}>{label}</button>
        ))}
      </div>
    </details>
  );
}

export function TeamView() {
  const roster = useMembers();
  const formatDate = useDateFormatter();
  const tasks = useTasks();
  const projects = useProjects();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [action, setAction] = useState<TeamAction | null>(null);
  const [notice, setNotice] = useState("");
  const search = useRef<HTMLInputElement>(null);

  const members = roster.filter((member) => !member.removed);
  const active = members.filter((member) => member.status === "Active").length;
  const term = query.trim().toLowerCase();
  const visible = members.filter((member) => (!role || member.role === role) && (!status || member.status === status) &&
    (member.name.toLowerCase().includes(term) || member.email.toLowerCase().includes(term)));
  const current = action && "id" in action ? members.find((member) => member.id === action.id) : undefined;
  const assignments = current ? tasks.filter((task) => task.assignee === current.id) : [];
  const associations = current ? projects.filter((project) => project.team.some((reference) =>
    projectMemberId(reference) === current.id) || assignments.some((task) => task.projectId === project.id)).length : 0;

  function reset() {
    setQuery("");
    setRole("");
    setStatus("");
  }

  return (
    <div className="projects-page team-page">
      <header className="projects-heading">
        <div><h1>Team</h1><p>Manage workspace membership and see who’s assigned to each project.</p></div>
        <button type="button" className="project-button project-primary" onClick={() => setAction({ kind: "invite" })}><UserPlus aria-hidden /> Invite member</button>
      </header>
      <dl className="team-counts" aria-label="Membership summary">
        <div><dt>Total</dt><dd>{members.length}</dd></div>
        <div><dt>Active</dt><dd>{active}</dd></div>
        <div><dt>Invited</dt><dd>{members.length - active}</dd></div>
      </dl>
      <section className="dash-panel" aria-label="Member directory">
        <div className="project-toolbar">
          <label className="project-search"><Search aria-hidden /><input ref={search} type="search" aria-label="Search members" placeholder="Search name or email" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <div className="team-filters">
            <select aria-label="Filter by role" value={role} onChange={(event) => setRole(event.target.value)}><option value="">All roles</option>{memberRoles.map((item) => <option key={item}>{item}</option>)}</select>
            <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}><option value="">All statuses</option>{memberStatuses.map((item) => <option key={item}>{item}</option>)}</select>
          </div>
        </div>
        <div className="project-list-meta team-list-meta">
          <p aria-live="polite">{visible.length} {visible.length === 1 ? "member" : "members"}</p>
          {(term || role || status) && <button type="button" onClick={() => { reset(); search.current?.focus(); }}>Clear filters</button>}
        </div>
        {visible.length ? <ul className="project-list">{visible.map((member) => (
          <li className="team-row" key={member.id} id={`member-${member.id}`}>
            <span className="dash-avatar" aria-hidden>{member.initials}</span>
            <div className="project-record team-name"><h2><button type="button" onClick={() => setAction({ kind: "details", id: member.id })}>{member.name}</button></h2><p>{member.email}</p></div>
            <span className="team-role">{member.role}</span>
            <span className="team-status dash-status" data-status={member.status}>{member.status}</span>
            <span className="team-date">{member.status === "Active" ? "Joined " : "Invited "}<time dateTime={member.date}>{formatDate(member.date)}</time></span>
            <MemberActions member={member} open={setAction} />
          </li>
        ))}</ul> : <div className="project-empty"><h2>No matching members</h2><p>Try another name, email, role, or status.</p></div>}
      </section>
      <p className="project-notice" role="status">{notice}</p>
      {action && <TeamDialog action={action} member={current}
        protectedOwner={current ? protectsOwner(current, roster) : false}
        counts={{ tasks: assignments.length, completed: assignments.filter((task) => task.status === "Done").length, projects: associations }}
        close={() => { setAction(null); if (!document.activeElement?.closest(".team-page")) search.current?.focus(); }}
        saved={(message) => { setNotice(message); if (action.kind === "invite") reset(); }} />}
    </div>
  );
}
