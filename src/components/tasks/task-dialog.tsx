"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useMembers } from "@/lib/team-store";
import { memberLabel } from "@/lib/team";
import type { Project } from "@/lib/projects";
import { isTaskAssignee, isTaskPriority, isTaskStatus, taskPriorities, taskStatuses, type Task, type TaskFields } from "@/lib/tasks";

export function TaskDialog({ task, projects, onClose, onSave }: {
  task: Task | null;
  projects: readonly Project[];
  onClose: () => void;
  onSave: (fields: TaskFields) => boolean;
}) {
  const roster = useMembers();
  const members = roster.filter((member) => !member.removed && member.status === "Active");
  const historical = task?.assignee && !members.some((member) => member.id === task.assignee) ? task.assignee : "";
  const previous = roster.find((member) => member.id === historical);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleInput = useRef<HTMLInputElement>(null);
  const projectInput = useRef<HTMLSelectElement>(null);
  const [error, setError] = useState<{ field?: "title" | "projectId"; message: string }>();

  useEffect(() => {
    dialog.current?.showModal();
    titleInput.current?.focus();
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const title = String(fields.get("title") ?? "").trim();
    const projectId = String(fields.get("projectId") ?? "");
    if (!title) {
      setError({ field: "title", message: "Enter a task title." });
      titleInput.current?.focus();
      return;
    }
    if (!projects.some((project) => project.id === projectId)) {
      setError({ field: "projectId", message: "Choose an available project." });
      projectInput.current?.focus();
      return;
    }
    const assignee = fields.get("assignee");
    const priority = fields.get("priority");
    const status = fields.get("status");
    if (!isTaskAssignee(assignee) || !isTaskPriority(priority) || !isTaskStatus(status)) return;
    if (!onSave({ title, projectId, assignee, priority, status, description: String(fields.get("description") ?? "").trim(), due: String(fields.get("due") ?? "") })) {
      setError({ message: "Task could not be saved. Check that the project is available and browser storage is enabled." });
      return;
    }
    dialog.current?.close();
  }

  return (
    <dialog ref={dialog} className="project-dialog" aria-labelledby="task-dialog-title" onClose={onClose}>
      <h2 id="task-dialog-title">{task ? "Edit task" : "New task"}</h2>
      <form onSubmit={submit}>
        <label>Task title <span>(required)</span>
          <input ref={titleInput} name="title" maxLength={120} defaultValue={task?.title} aria-required="true"
            aria-invalid={error?.field === "title" || undefined} aria-describedby={error?.field === "title" ? "task-title-error" : undefined}
            onChange={() => { if (error?.field === "title") setError(undefined); }} />
          {error?.field === "title" && <span id="task-title-error" className="project-form-error" role="alert">{error.message}</span>}
        </label>
        <label>Description <span>(optional)</span><textarea name="description" rows={2} maxLength={500} defaultValue={task?.description} /></label>
        <label>Project <span>(required)</span>
          <select ref={projectInput} name="projectId" defaultValue={task?.projectId ?? ""} aria-required="true"
            aria-invalid={error?.field === "projectId" || undefined} aria-describedby={error?.field === "projectId" ? "task-project-error" : undefined}
            onChange={() => { if (error?.field === "projectId") setError(undefined); }}>
            <option value="">Choose a project</option>
            {projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}
          </select>
          {error?.field === "projectId" && <span id="task-project-error" className="project-form-error" role="alert">{error.message}</span>}
        </label>
        <label>Assignee<select name="assignee" defaultValue={task?.assignee ?? ""}>
          <option value="">Unassigned</option>
          {historical && <option value={historical}>{previous ? memberLabel(previous) : "Former assignee"}</option>}
          {members.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}
        </select></label>
        <div className="task-form-pair">
          <label>Priority<select name="priority" defaultValue={task?.priority ?? "Medium"}>{taskPriorities.map((priority) => <option key={priority}>{priority}</option>)}</select></label>
          <label>Status<select name="status" defaultValue={task?.status ?? "To do"}>{taskStatuses.map((status) => <option key={status}>{status}</option>)}</select></label>
        </div>
        <label>Due date<input name="due" type="date" min="0001-01-01" max="9999-12-31" defaultValue={task?.due} /></label>
        {error && !error.field && <p className="project-form-error" role="alert">{error.message}</p>}
        <div className="project-dialog-actions">
          <button className="project-button" type="button" onClick={() => dialog.current?.close()}>Cancel</button>
          <button className="project-button project-primary" type="submit">{task ? "Save changes" : "Create task"}</button>
        </div>
      </form>
    </dialog>
  );
}
