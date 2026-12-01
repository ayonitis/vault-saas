"use client";

import { createBrowserStore } from "./browser-store";

export const landingPages = ["Overview", "My Tasks", "Projects", "Board"] as const;
export const dateFormats = ["DD/MM/YYYY", "MM/DD/YYYY"] as const;
export const weekStarts = ["Monday", "Sunday"] as const;

type Workspace = { name: string; description: string };
export type Preferences = {
  landingPage: (typeof landingPages)[number];
  dateFormat: (typeof dateFormats)[number];
  weekStartsOn: (typeof weekStarts)[number];
};
type Settings = { workspace: Workspace; preferences: Preferences };

const defaults: Settings = {
  workspace: { name: "Acme Studio", description: "" },
  preferences: { landingPage: "Overview", dateFormat: "DD/MM/YYYY", weekStartsOn: "Monday" },
};

function isSettings(value: unknown): value is Settings {
  if (!value || typeof value !== "object") return false;
  const { workspace, preferences } = value as Partial<Settings>;
  return !!workspace && typeof workspace.name === "string" && !!workspace.name.trim() &&
    typeof workspace.description === "string" && !!preferences &&
    landingPages.includes(preferences.landingPage) && dateFormats.includes(preferences.dateFormat) &&
    weekStarts.includes(preferences.weekStartsOn);
}

const store = createBrowserStore("vault.settings.v1", [defaults], (value): value is Settings[] =>
  Array.isArray(value) && value.length === 1 && isSettings(value[0]),
);

export function useSettings() {
  return store.useRecords()[0];
}

export function saveSettings(change: Partial<Settings>) {
  return store.update(([settings]) => [{ ...settings, ...change }]);
}

export function useDateFormatter() {
  const { preferences } = useSettings();
  return (date: string) => {
    const [year, month, day] = date.split("-");
    return preferences.dateFormat === "DD/MM/YYYY" ? [day, month, year].join("/") : [month, day, year].join("/");
  };
}
