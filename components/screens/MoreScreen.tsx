'use client';

import { Globe, Lock, Download, Trash2, BookOpen, Users, AlertCircle } from 'lucide-react';
import React, { useState, useRef } from 'react';
import { useAppConfig } from '../../lib/config';

export default function MoreScreen() {
  const { config, setConfig, exportConfig, importConfigFromText } = useAppConfig();
  const [newLanguage, setNewLanguage] = useState('');
  const [newResourceTitle, setNewResourceTitle] = useState('');
  const [newResourceDesc, setNewResourceDesc] = useState('');
  const [newTherapistName, setNewTherapistName] = useState('');
  const [newTherapistSpec, setNewTherapistSpec] = useState('');
  const [newTherapistLangs, setNewTherapistLangs] = useState('');
  const [newReportTitle, setNewReportTitle] = useState('');
  const [newReportDate, setNewReportDate] = useState('');
  const [newReportStatus, setNewReportStatus] = useState('Draft');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [anonMode, setAnonMode] = useState<boolean>(config.anonMode ?? false);

  function addLanguage() {
    if (!newLanguage) return;
    if (config.languages.includes(newLanguage)) return;
    setConfig({ languages: [...config.languages, newLanguage] });
    setNewLanguage('');
  }

  function removeLanguage(lang: string) {
    setConfig({ languages: config.languages.filter((l) => l !== lang) });
  }

  function addLegalResource() {
    if (!newResourceTitle) return;
    const next = { id: Date.now(), title: newResourceTitle, description: newResourceDesc };
    setConfig({ legalResources: [...config.legalResources, next] });
    setNewResourceTitle('');
    setNewResourceDesc('');
  }

  function removeLegalResource(id: number) {
    setConfig({ legalResources: config.legalResources.filter((r) => r.id !== id) });
  }

  function addTherapist() {
    if (!newTherapistName) return;
    const next = {
      id: Date.now(),
      name: newTherapistName,
      specialization: newTherapistSpec || 'General',
      languages: newTherapistLangs ? newTherapistLangs.split(',').map((s) => s.trim()) : [],
    };
    setConfig({ therapists: [...config.therapists, next] });
    setNewTherapistName('');
    setNewTherapistSpec('');
    setNewTherapistLangs('');
  }

  function removeTherapist(id: number) {
    setConfig({ therapists: config.therapists.filter((t) => t.id !== id) });
  }

  function addReport() {
    if (!newReportTitle) return;
    const next = { id: Date.now(), date: newReportDate || new Date().toISOString().slice(0, 10), title: newReportTitle, status: newReportStatus };
    setConfig({ reports: [...config.reports, next] });
    setNewReportTitle('');
    setNewReportDate('');
    setNewReportStatus('Draft');
  }

  function removeReport(id: number) {
    setConfig({ reports: config.reports.filter((r) => r.id !== id) });
  }

  function onImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      importConfigFromText(text);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(f);
  }

  return (
    <div className="h-full overflow-auto animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12 animate-in slide-in-from-top-4 duration-700">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-3">Settings & Resources</h1>
          <p className="text-muted-foreground">Customize your experience and access legal information.</p>
        </div>

        {/* Main Content */}
        <div className="space-y-12">
        {/* Settings Grid */}
        <div className="animate-in slide-in-from-left-4 duration-700 delay-100">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Settings</h2>
          
          <div className="space-y-4">
            {/* Language */}
            <div className="p-6 bg-card border border-border rounded-xl hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-primary" />
                  <label className="font-bold text-foreground">Language</label>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex gap-2 flex-wrap">
                  {config.languages.map((lang) => (
                    <span key={lang} className="px-3 py-1 bg-muted text-muted-foreground rounded flex items-center gap-2 text-sm">
                      {lang}
                      <button type="button" onClick={() => removeLanguage(lang)} className="text-xs text-destructive ml-2 hover:underline cursor-pointer">x</button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 mt-4 flex-col sm:flex-row">
                  <input
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addLanguage()}
                    placeholder="Add language"
                    className="px-3 py-2 border border-border rounded w-full bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  <button type="button" onClick={addLanguage} className="px-3 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition cursor-pointer">Add</button>
                </div>
              </div>
            </div>

            {/* Anonymous Mode */}
            <div className="p-6 bg-card border border-border rounded-xl hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-bold text-foreground">Anonymous Mode</div>
                    <div className="text-xs text-muted-foreground mt-1">Obscure sensitive information in UI</div>
                  </div>
                </div>
                <button type="button"
                  onClick={() => {
                    setAnonMode(!anonMode);
                    setConfig({ anonMode: !anonMode });
                  }}
                  className="relative w-12 h-6 rounded-full transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    anonMode ? 'bg-primary' : 'bg-border'
                  }"
                >
                  <div
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      anonMode ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Resources */}
        <div className="animate-in slide-in-from-right-4 duration-700 delay-200">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Legal Resources</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {config.legalResources.map((resource) => (
              <div key={resource.id} className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 text-left hover:shadow-md hover:-translate-y-0.5">
                <div className="flex items-start gap-4 justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-foreground break-words">{resource.title}</div>
                      <div className="text-xs text-muted-foreground mt-2 break-words">{resource.description}</div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <button type="button" onClick={() => removeLegalResource(resource.id)} className="text-xs text-destructive hover:underline cursor-pointer">Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-card border border-border rounded-xl mb-6 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
            <h3 className="font-bold mb-3">Add Legal Resource</h3>
            <div className="space-y-2 mb-3">
              <input value={newResourceTitle} onChange={(e) => setNewResourceTitle(e.target.value)} placeholder="Title" className="w-full px-3 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              <input value={newResourceDesc} onChange={(e) => setNewResourceDesc(e.target.value)} placeholder="Description" className="w-full px-3 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <div className="text-right">
              <button type="button" onClick={addLegalResource} className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition cursor-pointer">Add Resource</button>
            </div>
          </div>

          {/* Lawyer Directory */}
          <div className="p-8 bg-card border border-border rounded-xl hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
            <div className="flex items-start gap-4 flex-col sm:flex-row">
              <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-foreground mb-2">Lawyer Directory</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Find legal professionals specializing in survivor advocacy and case support.
                </p>
                <button type="button" onClick={() => alert('Opening lawyer directory')} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer">
                  Browse Directory
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div>
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Data & Account</h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full p-6 bg-card border border-border rounded-lg hover:border-primary/40 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Download className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-bold text-foreground truncate">Export App Config</span>
                </div>
                <div className="flex-shrink-0">
                  <button type="button" onClick={exportConfig} className="px-3 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition cursor-pointer whitespace-nowrap">Export</button>
                </div>
              </div>

              <div className="w-full p-6 bg-card border border-border rounded-lg hover:border-primary/40 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Download className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-bold text-foreground truncate">Import App Config</span>
                </div>
                <div className="flex-shrink-0">
                  <input ref={fileInputRef} onChange={onImportFile} type="file" accept="application/json" className="hidden" />
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="px-3 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition cursor-pointer whitespace-nowrap">Import</button>
                </div>
              </div>
            </div>

            <button type="button" onClick={() => alert('Delete account - confirm action')} className="w-full p-6 bg-card border border-destructive/20 rounded-lg hover:border-destructive/40 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 cursor-pointer">
              <div className="flex items-center gap-3 min-w-0">
                <Trash2 className="w-5 h-5 text-destructive flex-shrink-0" />
                <span className="font-bold text-destructive">Delete Account</span>
              </div>
              <span className="text-xs text-destructive/70 flex-shrink-0">Permanent</span>
            </button>
          </div>
        </div>

        {/* Therapists Admin */}
        <div>
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Therapists (Admin)</h2>
          <div className="space-y-4 mb-6">
            {config.therapists.map((t) => (
              <div key={t.id} className="p-4 bg-card border border-border rounded flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-bold text-foreground truncate">{t.name}</div>
                  <div className="text-xs text-muted-foreground mt-1 truncate">{t.specialization} — {t.languages.join(', ')}</div>
                </div>
                <div className="flex-shrink-0">
                  <button type="button" onClick={() => removeTherapist(t.id)} className="text-xs text-destructive hover:underline cursor-pointer">Remove</button>
                </div>
              </div>
            ))}

            <div className="p-6 bg-card border border-border rounded">
              <h3 className="font-bold mb-3">Add Therapist</h3>
              <div className="space-y-2 mb-3">
                <input value={newTherapistName} onChange={(e) => setNewTherapistName(e.target.value)} placeholder="Name" className="w-full px-3 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                <input value={newTherapistSpec} onChange={(e) => setNewTherapistSpec(e.target.value)} placeholder="Specialization" className="w-full px-3 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                <input value={newTherapistLangs} onChange={(e) => setNewTherapistLangs(e.target.value)} placeholder="Languages (comma separated)" className="w-full px-3 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div className="text-right">
                <button type="button" onClick={addTherapist} className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition cursor-pointer">Add Therapist</button>
              </div>
            </div>
          </div>
        </div>

        {/* Reports Admin */}
        <div>
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Reports</h2>
          <div className="space-y-3 mb-6">
            {config.reports.map((r) => (
              <div key={r.id} className="p-4 bg-card border border-border rounded flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-bold text-foreground truncate">{r.title}</div>
                  <div className="text-xs text-muted-foreground mt-1 truncate">{r.date} — {r.status}</div>
                </div>
                <div className="flex-shrink-0">
                  <button type="button" onClick={() => removeReport(r.id)} className="text-xs text-destructive hover:underline cursor-pointer">Remove</button>
                </div>
              </div>
            ))}

            <div className="p-6 bg-card border border-border rounded">
              <h3 className="font-bold mb-3">Add Report</h3>
              <div className="space-y-2 mb-3">
                <input value={newReportTitle} onChange={(e) => setNewReportTitle(e.target.value)} placeholder="Title" className="w-full px-3 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                <input value={newReportDate} onChange={(e) => setNewReportDate(e.target.value)} placeholder="YYYY-MM-DD" className="w-full px-3 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                <select value={newReportStatus} onChange={(e) => setNewReportStatus(e.target.value)} className="w-full px-3 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option>Draft</option>
                  <option>Saved</option>
                  <option>Final</option>
                </select>
              </div>
              <div className="text-right">
                <button type="button" onClick={addReport} className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition cursor-pointer">Add Report</button>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="p-8 bg-card border border-border rounded-lg">
          <div className="flex gap-4">
            <div className="p-3 bg-primary/10 rounded-md h-fit">
              <AlertCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-2">Your Privacy is Sacred</h3>
              <p className="text-sm text-muted-foreground">
                All data is encrypted end-to-end. Nothing is shared without your explicit consent. We will never automatically report your information. You maintain full control over your safety and recovery journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
