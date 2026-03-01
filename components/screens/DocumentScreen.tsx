'use client';

import { Plus, FileText, Upload, Download, Trash2 } from 'lucide-react';
import { useAppConfig } from '../../lib/config';

export default function DocumentScreen() {
  const { config } = useAppConfig();
  const reports = config.reports;

  return (
    <div className="h-full overflow-auto animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12 animate-in slide-in-from-top-4 duration-700">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-3">My Records</h1>
          <p className="text-muted-foreground">Securely document incidents and store evidence for future reference.</p>
        </div>

        {/* New Report Button */}
        <button type="button" onClick={() => alert('Create new record - form will appear')} className="w-full mb-12 p-6 border-2 border-dashed border-primary/40 hover:border-primary bg-primary/5 hover:bg-primary/10 rounded-xl transition-all duration-300 flex items-center gap-4 cursor-pointer hover:shadow-md animate-in slide-in-from-bottom-4 duration-700 delay-100">
          <div className="p-3 bg-primary/20 rounded-lg">
            <Plus className="w-6 h-6 text-primary" />
          </div>
          <div className="text-left flex-1">
            <div className="font-bold text-foreground">Create New Record</div>
            <div className="text-sm text-muted-foreground">Document an incident with secure encryption</div>
          </div>
        </button>

        {/* Reports Grid */}
        <div className="mb-12 animate-in slide-in-from-left-4 duration-700 delay-200">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Recent Records</h2>
          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 group cursor-pointer hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground">{report.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{report.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      report.status === 'Draft'
                        ? 'bg-muted text-muted-foreground'
                        : 'bg-accent/20 text-accent'
                    }`}>
                      {report.status}
                    </span>
                    <button type="button" onClick={() => alert('Download report')} className="p-2 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Download className="w-4 h-4" />
                    </button>
                    <button type="button" onClick={() => alert('Delete report')} className="p-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evidence Vault */}
        <div className="mb-12 animate-in slide-in-from-right-4 duration-700 delay-300">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Evidence Vault</h2>
          <button type="button" onClick={() => alert('Upload evidence - file picker will appear')} className="w-full p-8 border-2 border-dashed border-accent/40 hover:border-accent bg-accent/5 hover:bg-accent/10 rounded-xl transition-all duration-300 flex flex-col items-center justify-center gap-3 cursor-pointer hover:shadow-md animate-in slide-in-from-bottom-4 duration-700 delay-400">
            <div className="p-3 bg-accent/20 rounded-lg">
              <Upload className="w-6 h-6 text-accent" />
            </div>
            <div>
              <div className="font-bold text-foreground">Upload Evidence</div>
              <div className="text-xs text-muted-foreground mt-1">Photos, messages, documents</div>
            </div>
          </button>
        </div>

        {/* Info Section */}
        <div className="bg-card border border-border rounded-xl p-6 animate-in slide-in-from-bottom-4 duration-700 delay-500">
          <h3 className="font-bold text-foreground mb-2">Encryption & Privacy</h3>
          <p className="text-sm text-muted-foreground">
            All records are encrypted end-to-end. You control who sees your documentation. Export or delete anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
