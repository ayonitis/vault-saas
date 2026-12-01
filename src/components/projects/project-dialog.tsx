"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { isProjectStatus, projectStatuses, type Project, type ProjectFields } from "@/lib/projects";

export type ProjectDialogAction =
  | { kind: "create" }
  | { kind: "edit" | "archive"; project: Project };

export function ProjectDialog({ action, onClose, onSave }: {
  action: ProjectDialogAction;
  onClose: () => void;
  onSave: (fields?: ProjectFields) => boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const [error, setError] = useState("");
  const [invalidName, setInvalidName] = useState(false);
  const project = "project" in action ? action.project : undefined;
  const archive = action.kind === "archive";
  const heading = archive ? "Archive project" : action.kind === "edit" ? "Edit project" : "New project";

  useEffect(() => {
    dialog.current?.showModal();
    (archive ? cancel : nameField).current?.focus();
  }, [archive]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    const status = data.get("status");
    if (!archive && !title) {
      setInvalidName(true);
      setError("Enter a project name.");
      nameField.current?.focus();
      return;
    }
    const fields = { title, description: String(data.get("description") ?? "").trim(), due: String(data.get("due") ?? ""), status };
    if (!archive && !isProjectStatus(status)) return;
    const saved = archive ? onSave() : isProjectStatus(status) && onSave({ ...fields, status });
    if (!saved) {
      setInvalidName(false);
      setError("Changes could not be saved in this browser. Try again.");
      return;
    }
    dialog.current?.close();
  }

  return (
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onClose={onClose}>
      <h2 id="project-dialog-title">{heading}</h2>
      <form onSubmit={submit}>
        {archive ? (
          <p><strong>{project?.title}</strong> will move to Archived. It will still be available in this workspace.</p>
        ) : (
          <>
            <label>Project name <span>(required)</span><input ref={nameField} name="title" defaultValue={project?.title} maxLength={100} aria-required="true" aria-invalid={invalidName || undefined} aria-describedby={invalidName ? "project-form-error" : undefined} onChange={() => { if (invalidName) { setInvalidName(false); setError(""); } }} /></label>
            <label>Description <span>(optional)</span><textarea name="description" defaultValue={project?.description} rows={3} maxLength={500} /></label>
            <label>Due date<input type="date" name="due" defaultValue={project?.due} min="0001-01-01" max="9999-12-31" /></label>
            <label>Status<select name="status" defaultValue={project?.status ?? "On track"}>{projectStatuses.map((status) => <option key={status}>{status}</option>)}</select></label>
          </>
        )}
        {error && <p id="project-form-error" className="project-form-error" role="alert">{error}</p>}
        <div className="project-dialog-actions">
          <button type="button" ref={cancel} className="project-button" onClick={() => dialog.current?.close()}>Cancel</button>
          <button type="submit" className={archive ? "project-button project-archive-button" : "project-button project-primary"}>{archive ? "Archive project" : action.kind === "edit" ? "Save changes" : "Create project"}</button>
        </div>
      </form>
    </dialog>
  );
}
