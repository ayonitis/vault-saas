"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useDateFormatter } from "@/lib/settings-store";
import { isMemberEmail, isMemberRole, memberRoles, type TeamMember } from "@/lib/team";
import { inviteMember, updateMember } from "@/lib/team-store";

export type TeamAction = { kind: "invite" } | { kind: "details" | "role" | "remove"; id: string };

export function TeamDialog({ action, member, protectedOwner, counts, close, saved }: {
  action: TeamAction;
  member?: TeamMember;
  protectedOwner: boolean;
  counts: { tasks: number; completed: number; projects: number };
  close: () => void;
  saved: (message: string) => void;
}) {
  const formatDate = useDateFormatter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState<{ field?: "name" | "email"; message: string }>();
  const title = { invite: "Invite member", details: "Member details", role: "Change role", remove: "Remove member" }[action.kind];

  useEffect(() => { dialog.current?.showModal(); }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const role = data.get("role");
    let message: string;
    if (action.kind === "invite") {
      const name = String(data.get("name") ?? "").trim();
      const email = String(data.get("email") ?? "").trim();
      const field = !name ? "name" : !isMemberEmail(email) ? "email" : undefined;
      if (field) {
        setError({ field, message: field === "name" ? "Enter a full name." : "Enter a valid email address." });
        (form.elements.namedItem(field) as HTMLInputElement).focus();
        return;
      }
      if (!isMemberRole(role)) return;
      message = inviteMember(name, email, role);
      if (message.startsWith("That email")) {
        setError({ field: "email", message });
        (form.elements.namedItem("email") as HTMLInputElement).focus();
        return;
      }
    } else if (member && action.kind === "role" && isMemberRole(role)) {
      message = updateMember(member.id, { role });
    } else if (member && action.kind === "remove") {
      message = updateMember(member.id, { removed: true });
    } else return;
    if (message) {
      setError({ message });
      return;
    }
    saved(action.kind === "invite" ? "Demo invitation saved. No email was sent." :
      action.kind === "role" ? "Member role updated." : "Member removed. Assignment history was kept.");
    dialog.current?.close();
  }

  function fieldError(field: "name" | "email") {
    return error?.field === field ? error.message : undefined;
  }

  return (
    <dialog ref={dialog} className="project-dialog team-dialog" aria-labelledby="team-dialog-title" onClose={close}>
      <h2 id="team-dialog-title">{title}</h2>
      {action.kind === "details" && member ? (
        <div className="team-details">
          <p><strong>{member.name}</strong><br />{member.email}</p>
          <dl>
            <div><dt>Role</dt><dd>{member.role}</dd></div>
            <div><dt>Status</dt><dd>{member.status}</dd></div>
            <div><dt>{member.status === "Active" ? "Joined" : "Invited"}</dt><dd><time dateTime={member.date}>{formatDate(member.date)}</time></dd></div>
            <div><dt>Assigned tasks</dt><dd>{counts.tasks}</dd></div>
            <div><dt>Completed tasks</dt><dd>{counts.completed}</dd></div>
            <div><dt>Associated projects</dt><dd>{counts.projects}</dd></div>
          </dl>
          <p className="team-muted">Counts include archived projects and historical assignments.</p>
          <div className="project-dialog-actions"><button type="button" className="project-button" onClick={() => dialog.current?.close()}>Close</button></div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          {action.kind === "invite" && <>
            <p className="team-muted">This demo saves a pending invitation in this browser. It sends no email.</p>
            <label>Full name<input name="name" autoComplete="name" maxLength={120} required aria-invalid={!!fieldError("name")} aria-describedby={fieldError("name") ? "team-name-error" : undefined} onChange={() => { if (error?.field === "name") setError(undefined); }} />
              {fieldError("name") && <span id="team-name-error" className="team-error" role="alert">{fieldError("name")}</span>}</label>
            <label>Email address<input type="email" name="email" autoComplete="email" maxLength={254} required aria-invalid={!!fieldError("email")} aria-describedby={fieldError("email") ? "team-email-error" : undefined} onChange={() => { if (error?.field === "email") setError(undefined); }} />
              {fieldError("email") && <span id="team-email-error" className="team-error" role="alert">{fieldError("email")}</span>}</label>
          </>}
          {action.kind === "role" && <p><strong>{member?.name}</strong> is currently {member?.role}. Confirm the change below. Demo roles are labels only.</p>}
          {action.kind !== "remove" && <label>Role<select name="role" defaultValue={member?.role ?? "Member"} disabled={protectedOwner}>
            {memberRoles.map((role) => <option key={role}>{role}</option>)}
          </select></label>}
          {action.kind === "remove" && <p>Remove <strong>{member?.name}</strong> from the directory? Existing task assignments and project records will remain in their history.</p>}
          {protectedOwner && <p className="team-muted">Assign another active Owner before changing or removing the only active Owner.</p>}
          {error && !error.field && <p className="team-error" role="alert">{error.message}</p>}
          <div className="project-dialog-actions">
            <button type="button" className="project-button" onClick={() => dialog.current?.close()}>Cancel</button>
            <button type="submit" className={`project-button ${action.kind === "remove" ? "project-archive-button" : "project-primary"}`} disabled={protectedOwner}>
              {action.kind === "invite" ? "Save demo invitation" : action.kind === "role" ? "Confirm role change" : "Confirm removal"}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
