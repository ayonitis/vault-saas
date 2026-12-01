"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { currentMemberId, isMemberEmail, type TeamMember } from "@/lib/team";
import { updateCurrentProfile, useMembers } from "@/lib/team-store";
import { dateFormats, landingPages, saveSettings, useSettings, weekStarts, type Preferences } from "@/lib/settings-store";

type Feedback = { text: string; error?: boolean };

function Section({ id, title, description, children, onSubmit, feedback }: {
  id: string; title: string; description: string; children: ReactNode;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void; feedback?: Feedback;
}) {
  return <section className="settings-section" aria-labelledby={id}>
    <div><h2 id={id}>{title}</h2><p>{description}</p></div>
    <form noValidate onSubmit={onSubmit}>
      {children}
      <div className="settings-actions">
        <button type="submit" className="project-button project-primary">Save {title.toLowerCase()}</button>
        <span role="status" data-error={feedback?.error}>{feedback?.text}</span>
      </div>
    </form>
  </section>;
}

function Field({ id, label, detail, error, children }: {
  id: string; label: string; detail?: string; error?: string; children: ReactNode;
}) {
  return <div className="settings-field">
    <label htmlFor={id}>{label}</label>
    {detail && <p id={id + "-help"}>{detail}</p>}
    {children}
    {error && <p id={id + "-error"} className="settings-error">{error}</p>}
  </div>;
}

function Profile({ member }: { member: TeamMember }) {
  const [draft, setDraft] = useState<Partial<Pick<TeamMember, "name" | "email" | "jobTitle">>>({});
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [feedback, setFeedback] = useState<Feedback>();
  const name = draft.name ?? member.name;
  const email = draft.email ?? member.email;
  const jobTitle = draft.jobTitle ?? member.jobTitle ?? "";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nameError = name.trim() ? undefined : "Enter your display name.";
    const emailError = isMemberEmail(email.trim()) ? undefined : "Enter a valid email address.";
    setErrors({ name: nameError, email: emailError });
    if (nameError || emailError) {
      setFeedback({ text: "Check the highlighted fields.", error: true });
      event.currentTarget.querySelector<HTMLInputElement>(nameError ? "#profile-name" : "#profile-email")?.focus();
      return;
    }

    const result = updateCurrentProfile(name, email, jobTitle);
    if (result === "duplicate") {
      setErrors({ email: "That email belongs to another team member." });
      setFeedback({ text: "Check the highlighted field.", error: true });
      event.currentTarget.querySelector<HTMLInputElement>("#profile-email")?.focus();
    } else if (result === "failed") {
      setFeedback({ text: "Your profile could not be saved in this browser.", error: true });
    } else {
      setDraft({});
      setFeedback({ text: "Profile saved." });
    }
  }

  return <Section id="settings-profile" title="Profile" description="Your identity across this workspace." feedback={feedback} onSubmit={submit}>
    <div className="settings-identity">
      <span className="dash-avatar" aria-hidden>{member.initials}</span>
      <div><strong>{member.name}</strong><p>Workspace role · {member.role}</p></div>
    </div>
    <Field id="profile-name" label="Display name" error={errors.name}>
      <input id="profile-name" autoComplete="name" required maxLength={80} value={name} aria-invalid={!!errors.name} aria-describedby={errors.name ? "profile-name-error" : undefined} onChange={(event) => { setDraft({ ...draft, name: event.target.value }); setErrors({ ...errors, name: undefined }); setFeedback(undefined); }} />
    </Field>
    <Field id="profile-email" label="Email address" error={errors.email}>
      <input id="profile-email" type="email" autoComplete="email" required maxLength={254} value={email} aria-invalid={!!errors.email} aria-describedby={errors.email ? "profile-email-error" : undefined} onChange={(event) => { setDraft({ ...draft, email: event.target.value }); setErrors({ ...errors, email: undefined }); setFeedback(undefined); }} />
    </Field>
    <Field id="profile-title" label="Job title (optional)">
      <input id="profile-title" autoComplete="organization-title" maxLength={100} value={jobTitle} onChange={(event) => { setDraft({ ...draft, jobTitle: event.target.value }); setFeedback(undefined); }} />
    </Field>
  </Section>;
}

function Workspace() {
  const { workspace } = useSettings();
  const [draft, setDraft] = useState<Partial<typeof workspace>>({});
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState<Feedback>();
  const name = draft.name ?? workspace.name;
  const description = draft.description ?? workspace.description;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Enter a workspace name.");
      setFeedback({ text: "Check the highlighted field.", error: true });
      event.currentTarget.querySelector<HTMLInputElement>("#workspace-name")?.focus();
      return;
    }
    const saved = saveSettings({ workspace: { name: name.trim(), description: description.trim() } });
    setFeedback(saved ? { text: "Workspace saved." } : { text: "Your workspace could not be saved in this browser.", error: true });
    if (saved) setDraft({});
  }

  return <Section id="settings-workspace" title="Workspace" description="Details for your shared space in Vault." feedback={feedback} onSubmit={submit}>
    <Field id="workspace-name" label="Workspace name" error={error}>
      <input id="workspace-name" required maxLength={80} value={name} aria-invalid={!!error} aria-describedby={error ? "workspace-name-error" : undefined} onChange={(event) => { setDraft({ ...draft, name: event.target.value }); setError(""); setFeedback(undefined); }} />
    </Field>
    <Field id="workspace-description" label="Workspace description (optional)">
      <textarea id="workspace-description" rows={3} maxLength={500} value={description} onChange={(event) => { setDraft({ ...draft, description: event.target.value }); setFeedback(undefined); }} />
    </Field>
    <p className="settings-metadata"><strong>Workspace type</strong> Sample workspace</p>
  </Section>;
}

function PersonalPreferences() {
  const { preferences } = useSettings();
  const [draft, setDraft] = useState<Partial<Preferences>>({});
  const [feedback, setFeedback] = useState<Feedback>();
  const values = { ...preferences, ...draft };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const saved = saveSettings({ preferences: values });
    setFeedback(saved ? { text: "Preferences saved." } : { text: "Your preferences could not be saved in this browser.", error: true });
    if (saved) setDraft({});
  }

  return <Section id="settings-preferences" title="Preferences" description="Choose how Vault displays dates and organizes your week." feedback={feedback} onSubmit={submit}>
    <Field id="landing-page" label="Default landing page" detail="Saved for future use. Vault still opens Overview by default.">
      <select id="landing-page" aria-describedby="landing-page-help" value={values.landingPage} onChange={(event) => { setDraft({ ...draft, landingPage: event.target.value as Preferences["landingPage"] }); setFeedback(undefined); }}>
        {landingPages.map((value) => <option key={value}>{value}</option>)}
      </select>
    </Field>
    <Field id="date-format" label="Date format" detail="Controls numeric dates across the workspace.">
      <select id="date-format" aria-describedby="date-format-help" value={values.dateFormat} onChange={(event) => { setDraft({ ...draft, dateFormat: event.target.value as Preferences["dateFormat"] }); setFeedback(undefined); }}>
        {dateFormats.map((value) => <option key={value}>{value}</option>)}
      </select>
    </Field>
    <Field id="week-start" label="Week starts on" detail="Sets the first day of the Calendar week.">
      <select id="week-start" aria-describedby="week-start-help" value={values.weekStartsOn} onChange={(event) => { setDraft({ ...draft, weekStartsOn: event.target.value as Preferences["weekStartsOn"] }); setFeedback(undefined); }}>
        {weekStarts.map((value) => <option key={value}>{value}</option>)}
      </select>
    </Field>
  </Section>;
}

export function SettingsView() {
  const member = useMembers().find((person) => person.id === currentMemberId);
  return <div className="projects-page settings-page">
    <header className="projects-heading"><div><h1>Settings</h1><p>Manage your profile, workspace details, and preferences.</p></div></header>
    <div className="settings-sections">
      {member ? <Profile member={member} /> : <p className="settings-unavailable">Your demo profile is unavailable.</p>}
      <Workspace />
      <PersonalPreferences />
    </div>
  </div>;
}
