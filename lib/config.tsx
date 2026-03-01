"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type LegalResource = { id: number; title: string; description: string };
type Therapist = { id: number; name: string; specialization: string; languages: string[] };
type Report = { id: number; date: string; title: string; status: string };

export type AppConfig = {
  language: string;
  languages: string[];
  anonMode: boolean;
  legalResources: LegalResource[];
  therapists: Therapist[];
  reports: Report[];
  homeTitle: string;
  homeSubtitle: string;
  emergencyLabel: string;
  emergencySubtitle: string;
  privacyText: string;
};

const DEFAULT_CONFIG: AppConfig = {
  language: "english",
  languages: ["english", "spanish", "mandarin", "tagalog", "hindi"],
  anonMode: false,
  legalResources: [
    { id: 1, title: "FIR Guide", description: "How to file a First Information Report" },
    { id: 2, title: "Court Process", description: "Understanding the legal proceedings" },
    { id: 3, title: "Survivor Rights", description: "Your rights and protections under the law" },
    { id: 4, title: "Anti-Victim Blaming", description: "Addressing harmful myths and misconceptions" },
  ],
  therapists: [
    { id: 1, name: "Dr. Sarah Chen", specialization: "PTSD & Trauma", languages: ["English", "Mandarin"] },
    { id: 2, name: "Alex Rodriguez", specialization: "LGBTQIA+ Support", languages: ["English", "Spanish"] },
  ],
  reports: [
    { id: 1, date: "2024-02-28", title: "Incident Report #1", status: "Draft" },
    { id: 2, date: "2024-02-15", title: "Incident Report #2", status: "Saved" },
  ],
  homeTitle: "Support & Safety",
  homeSubtitle:
    "A secure platform designed to help you document, heal, and take control of your recovery journey.",
  emergencyLabel: "Crisis Support - Call Now",
  emergencySubtitle: "Available 24/7",
  privacyText:
    "You remain in complete control. No automatic reporting without your consent. All sensitive data is encrypted end-to-end. Anonymous mode available in settings.",
};

const STORAGE_KEY = "app_config_v1";

type AppConfigContextValue = {
  config: AppConfig;
  setConfig: (next: Partial<AppConfig>) => void;
  replaceConfig: (next: AppConfig) => void;
  exportConfig: () => void;
  importConfigFromText: (text: string) => void;
};

const AppConfigContext = createContext<AppConfigContextValue | undefined>(undefined);

export function AppConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfigState] = useState<AppConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppConfig;
        setConfigState((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      console.warn("Failed to load app config:", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (e) {
      console.warn("Failed to persist app config:", e);
    }
  }, [config]);

  function setConfig(next: Partial<AppConfig>) {
    setConfigState((prev) => ({ ...prev, ...next }));
  }

  function replaceConfig(next: AppConfig) {
    setConfigState(next);
  }

  function exportConfig() {
    try {
      const payload = JSON.stringify(config, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'app-config.json';
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.warn('Failed to export config', e);
    }
  }

  function importConfigFromText(text: string) {
    try {
      const parsed = JSON.parse(text) as AppConfig;
      // basic validation: ensure required keys exist
      if (parsed && typeof parsed === 'object' && 'language' in parsed) {
        replaceConfig({ ...DEFAULT_CONFIG, ...parsed });
      } else {
        console.warn('Imported config appears invalid');
      }
    } catch (e) {
      console.warn('Failed to import config', e);
    }
  }

  return (
    <AppConfigContext.Provider value={{ config, setConfig, replaceConfig, exportConfig, importConfigFromText }}>
      {children}
    </AppConfigContext.Provider>
  );
}

export function useAppConfig() {
  const ctx = useContext(AppConfigContext);
  if (!ctx) throw new Error("useAppConfig must be used within AppConfigProvider");
  return ctx;
}

export default DEFAULT_CONFIG;
