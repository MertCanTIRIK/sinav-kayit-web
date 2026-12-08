"use client";

import { createContext, useContext } from "react";
import type { Settings } from "@/lib/settings";
import { site } from "@/lib/site";

const SettingsContext = createContext<Settings>({ name: site.name, logoUrl: null });

export function SettingsProvider({ value, children }: { value: Settings; children: React.ReactNode }) {
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}
