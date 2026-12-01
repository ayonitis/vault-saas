import { CalendarDays, Check, ChevronDown, ClipboardList, Folder, LayoutGrid, PanelLeft, Users } from "lucide-react";

const projects = [
  { name: "Website relaunch", complete: 12, total: 16, status: "On track" },
  { name: "Client onboarding", complete: 5, total: 8, status: "In progress" },
];

const tasks = [
  { name: "Review homepage copy", owner: "ML", due: "Jun 12", status: "In review" },
  { name: "Approve launch checklist", owner: "AR", due: "Jun 14", status: "To do" },
  { name: "Hand off page designs", owner: "SK", due: "Jun 16", status: "Done" },
];

export function WorkspacePreview() {
  return (
    <figure className="workspace-preview" id="workspace-preview" tabIndex={-1} aria-label="Example Vault workspace with project progress and tasks">
      <figcaption className="preview-bar">
        <span><PanelLeft aria-hidden /> Northline Studio</span><span>Sample workspace</span>
      </figcaption>
      <div className="preview-body">
        <div className="preview-sidebar">
          <p className="workspace-switch"><span>N</span> Northline Studio <ChevronDown aria-hidden /></p>
          <ul>
            <li className="current"><LayoutGrid aria-hidden /> Overview</li>
            <li><Folder aria-hidden /> Projects</li>
            <li><ClipboardList aria-hidden /> My tasks</li>
            <li><Users aria-hidden /> Team</li>
          </ul>
          <p className="sidebar-project-label">Your projects</p>
          {projects.map(({ name }) => <p className="sidebar-project" key={name}><Folder aria-hidden /> {name}</p>)}
        </div>
        <div className="preview-main">
          <div className="preview-heading">
            <div><p>Workspace / Overview</p><h2>Overview</h2></div>
            <div className="avatar-group" role="img" aria-label="Team members Maya Lee, Alex Rivera, and Sam Kim">
              {["ML", "AR", "SK"].map((owner) => <span key={owner} aria-hidden>{owner}</span>)}
            </div>
          </div>
          <div className="preview-section-label"><h3>Active projects</h3><span>2 projects</span></div>
          <div className="project-summaries">
            {projects.map(({ name, complete, total, status }) => (
              <div className="project-summary" key={name}>
                <p className="project-summary-name"><Folder aria-hidden /> {name}</p>
                <div className="project-detail"><span>{complete} of {total} tasks</span><span>{status}</span></div>
                <progress aria-label={`${name} completion`} value={complete} max={total} />
              </div>
            ))}
          </div>
          <div className="preview-section-label task-title"><h3>Recent tasks</h3><CalendarDays aria-hidden /></div>
          <table className="preview-table">
            <thead><tr><th scope="col">Task</th><th scope="col">Owner</th><th scope="col">Status</th><th scope="col">Due</th></tr></thead>
            <tbody>
              {tasks.map(({ name, owner, due, status }) => (
                <tr key={name}>
                  <td>{name}</td><td><span className="task-avatar">{owner}</span></td>
                  <td><span className="task-status" data-status={status}>{status === "Done" && <Check aria-hidden />}{status}</span></td>
                  <td>{due}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </figure>
  );
}
