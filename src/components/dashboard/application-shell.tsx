"use client";

import Link from "next/link";
import { Bell, CalendarDays, Columns3, ChevronDown, CircleHelp, ClipboardList, FolderKanban, LayoutGrid, Menu, Search, Settings, Users, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { VaultLogo } from "@/components/vault-logo";
import { useSettings } from "@/lib/settings-store";
import { unreadCount, useNotifications } from "@/lib/notification-store";
import { useMembers } from "@/lib/team-store";
import { currentMemberId, memberLabel } from "@/lib/team";

const primary = [
  { label: "Overview", icon: LayoutGrid, href: "/app" },
  { label: "My Tasks", icon: ClipboardList, href: "/app/tasks" },
  { label: "Board", icon: Columns3, href: "/app/board" },
  { label: "Projects", icon: FolderKanban, href: "/app/projects" },
  { label: "Calendar", icon: CalendarDays, href: "/app/calendar" },
  { label: "Team", icon: Users, href: "/app/team" },
  { label: "Notifications", icon: Bell, href: "/app/notifications" },
];
const secondary = [{ label: "Settings", icon: Settings, href: "/app/settings" }, { label: "Help & Support", icon: CircleHelp }];

function Sidebar({ close, pathname }: { close?: () => void; pathname: string }) {
  const { workspace } = useSettings();
  return (
    <div className="dash-sidebar-content">
      <div className="dash-brand">
        <Link href="/" aria-label="Vault public homepage"><VaultLogo decorative /></Link>
        {close && <button className="dash-icon-button" type="button" aria-label="Close navigation" onClick={close}><X aria-hidden /></button>}
      </div>
      <details className="dash-workspace">
        <summary><span className="dash-workspace-mark" aria-hidden>{Array.from(workspace.name)[0].toUpperCase()}</span><span>{workspace.name}</span><ChevronDown aria-hidden /></summary>
        <p>Sample workspace. Switching workspaces is unavailable.</p>
      </details>
      <nav aria-label="Application navigation">
        <p className="dash-nav-label">Workspace</p>
        <ul>{primary.map(({ label, icon: Icon, href }) => (
          <li key={label}>{href ? <Link aria-current={pathname === href ? "page" : undefined} href={href} onClick={close}><Icon aria-hidden />{label}</Link> : <span aria-disabled="true"><Icon aria-hidden />{label}</span>}</li>
        ))}</ul>
        <p className="dash-nav-label">Preferences</p>
        <ul>{secondary.map(({ label, icon: Icon, href }) => (
          <li key={label}>{href ? <Link aria-current={pathname === href ? "page" : href === "/app/settings" && pathname.startsWith(href + "/") ? "location" : undefined} href={href} onClick={close}><Icon aria-hidden />{label}</Link> : <span aria-disabled="true"><Icon aria-hidden />{label}</span>}</li>
        ))}</ul>
      </nav>
      <p className="dash-sidebar-note">Sample workspace</p>
    </div>
  );
}

export function ApplicationShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const unread = unreadCount(useNotifications());
  const member = useMembers().find((person) => person.id === currentMemberId);
  const drawer = useRef<HTMLDialogElement>(null);
  return (
    <div className="dash-shell">
      <a href="#dashboard-main" className="dash-skip">Skip to main content</a>
      <aside className="dash-sidebar"><Sidebar pathname={pathname} /></aside>
      <dialog ref={drawer} className="dash-drawer" aria-label="Workspace navigation" id="workspace-navigation">
        <Sidebar pathname={pathname} close={() => drawer.current?.close()} />
      </dialog>
      <div className="dash-frame">
        <header className="dash-header">
          <button type="button" className="dash-icon-button dash-menu-trigger" aria-label="Open navigation" aria-haspopup="dialog" aria-controls="workspace-navigation" onClick={() => drawer.current?.showModal()}><Menu aria-hidden /></button>
          <p className="dash-crumb"><span>Workspace</span><span aria-hidden>/</span><strong>{pathname === "/app/settings/billing" ? "Billing" : [...primary, ...secondary].find((item) => item.href === pathname)?.label ?? "Overview"}</strong></p>
          <div className="dash-tools">
            <details name="dashboard-tools" className="dash-tool dash-search">
              <summary><Search aria-hidden /><span>Search workspace</span></summary>
              <p>Search is unavailable in this sample workspace.</p>
            </details>
            <Link href="/app/notifications" className="dash-icon-button" aria-label={`Notifications, ${unread} unread`}>
              <Bell aria-hidden />{unread > 0 && <i className="dash-unread" aria-hidden />}
            </Link>
            <details name="dashboard-tools" className="dash-tool">
              <summary className="dash-icon-button" aria-label="Profile"><span className="dash-avatar">{member?.initials ?? "?"}</span></summary>
              <p><strong>{member ? memberLabel(member) : "Sample member"}</strong><br />Sample profile</p>
            </details>
          </div>
        </header>
        <main id="dashboard-main" tabIndex={-1} className="dash-main">{children}</main>
      </div>
    </div>
  );
}
