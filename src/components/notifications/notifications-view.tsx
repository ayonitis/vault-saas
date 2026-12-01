"use client";

import Link from "next/link";
import { Bell, CalendarDays, ClipboardList, FolderKanban, Users } from "lucide-react";
import { useRef, useState } from "react";
import { clearNotificationHistory, markAllNotificationsRead, setNotificationRead, unreadCount, useNotifications } from "@/lib/notification-store";
import { notificationCategories, notificationRoutes, type NotificationCategory } from "@/lib/notifications";
import { useProjects } from "@/lib/project-store";
import { useTasks } from "@/lib/task-store";
import { useDateFormatter, useSettings } from "@/lib/settings-store";
import { useMembers } from "@/lib/team-store";

const icons = { Tasks: ClipboardList, Projects: FolderKanban, Team: Users, Deadlines: CalendarDays };
const destinationLabel = { task: "Open My Tasks", project: "Open Projects", member: "Open Team" };
const formatTime = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Dhaka" });

const dateKey = new Intl.DateTimeFormat("sv-SE", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Dhaka" });
const fullTime = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeStyle: "long", timeZone: "Asia/Dhaka" });

export function NotificationsView() {
  const formatDate = useDateFormatter();
  const { workspace } = useSettings();
  const notifications = useNotifications();
  const tasks = useTasks();
  const projects = useProjects();
  const members = useMembers();
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [category, setCategory] = useState<NotificationCategory | "">("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [clearError, setClearError] = useState("");
  const confirmation = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const remaining = unreadCount(notifications);
  const visible = notifications.filter((item) => (!onlyUnread || !item.read) && (!category || item.category === category))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

  function report(saved: boolean, success: string) {
    setError(saved ? "" : "The inbox could not be saved in this browser. Try again.");
    setMessage(saved ? success : "");
  }

  return (
    <div className="projects-page inbox-page">
      <header className="projects-heading">
        <div><h1 ref={heading} tabIndex={-1}>Notifications</h1><p>Review saved updates from your sample workspace.</p></div>
        <div className="inbox-actions">
          <button type="button" className="project-button" disabled={!remaining} onClick={() => {
            if (onlyUnread) heading.current?.focus();
            report(markAllNotificationsRead(), "All notifications marked as read.");
          }}>Mark all as read</button>
          <button type="button" className="project-button" disabled={!notifications.length} onClick={() => {
            setClearError("");
            confirmation.current?.showModal();
            cancel.current?.focus();
          }}>Clear history</button>
        </div>
      </header>
      <section className="dash-panel" aria-label="Notification inbox">
        <div className="project-toolbar inbox-toolbar">
          <div className="project-filters" role="group" aria-label="Read state">
            <button type="button" aria-pressed={!onlyUnread} onClick={() => setOnlyUnread(false)}>All</button>
            <button type="button" aria-pressed={onlyUnread} onClick={() => setOnlyUnread(true)}>Unread</button>
          </div>
          <select aria-label="Filter by category" value={category} onChange={(event) => {
            const next = event.target.value;
            setCategory(notificationCategories.find((entry) => entry === next) ?? "");
          }}>
            <option value="">All categories</option>
            {notificationCategories.map((entry) => <option key={entry}>{entry}</option>)}
          </select>
        </div>
        <div className="project-list-meta inbox-summary"><p aria-live="polite">{notifications.length} total · {remaining} unread{category || onlyUnread ? ` · ${visible.length} shown` : ""}</p>
          {(category || onlyUnread) && <button type="button" onClick={() => { setOnlyUnread(false); setCategory(""); heading.current?.focus(); }}>Reset filters</button>}
        </div>
        {visible.length ? <ul className="project-list">{visible.map((item) => {
          const Icon = icons[item.category];
          const related = item.related;
          const name = related?.type === "task" ? tasks.find((task) => task.id === related.id)?.title :
            related?.type === "project" ? projects.find((project) => project.id === related.id)?.title :
            related?.type === "member" ? members.find((member) => member.id === related.id)?.name : undefined;
          const targetAvailable = related?.type === "project" ? projects.some((project) => project.id === related.id && !project.archived) :
            related?.type === "member" ? members.some((member) => member.id === related.id && !member.removed) : Boolean(name);
          return (
            <li className="inbox-row" key={item.id} data-unread={!item.read}>
              <Icon aria-hidden />
              <div className="inbox-record">
                <p className="inbox-meta">{item.category} · <time dateTime={item.createdAt} title={fullTime.format(new Date(item.createdAt))}>{formatDate(dateKey.format(new Date(item.createdAt)))} · {formatTime.format(new Date(item.createdAt))}</time>{!item.read && <span className="inbox-unread">Unread</span>}</p>
                <h2>{item.title}</h2>
                {name && <p className="inbox-related">{name}</p>}
                <p>{item.id === "sample-jordan-joined" ? `A teammate joined ${workspace.name} to help with client operations.` : item.description}</p>
              </div>
              <div className="inbox-row-actions">
                {related && <Link href={notificationRoutes[related.type] + (targetAvailable ? `#${related.type}-${encodeURIComponent(related.id)}` : "")}>{destinationLabel[related.type]}</Link>}
                <button type="button" aria-label={`${item.read ? "Mark as unread" : "Mark as read"}: ${item.title}`} onClick={() => {
                  if (onlyUnread && !item.read) heading.current?.focus();
                  report(setNotificationRead(item.id, !item.read), item.read ? "Notification marked as unread." : "Notification marked as read.");
                }}>{item.read ? "Mark as unread" : "Mark as read"}</button>
              </div>
            </li>
          );
        })}</ul> : <div className="project-empty">
          <Bell aria-hidden />
          <h2>{!notifications.length ? "Your inbox is empty" : onlyUnread ? "No unread notifications here" : "No matching notifications"}</h2>
          <p>{!notifications.length ? "Saved notifications will appear here." : "Change or reset the filters to see other updates."}</p>
        </div>}
      </section>
      <p className="project-notice" role="status">{message}</p>
      {error && <p className="inbox-error" role="alert">{error}</p>}
      <dialog ref={confirmation} className="project-dialog" aria-labelledby="inbox-clear-title" onClose={() => {
        if (!document.activeElement?.closest(".inbox-page")) heading.current?.focus();
      }}>
        <h2 id="inbox-clear-title">Clear notification history?</h2>
        <form onSubmit={(event) => {
          event.preventDefault();
          const saved = clearNotificationHistory();
          if (saved) {
            report(true, "Notification history cleared.");
            confirmation.current?.close();
          } else setClearError("History could not be cleared in this browser. Try again.");
        }}>
          <p>This removes all notifications saved in this browser, including unread ones.</p>
          {clearError && <p className="inbox-error" role="alert">{clearError}</p>}
          <div className="project-dialog-actions">
            <button ref={cancel} type="button" className="project-button" onClick={() => confirmation.current?.close()}>Cancel</button>
            <button type="submit" className="project-button project-archive-button">Clear history</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
