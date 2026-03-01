'use client';

import { AlertCircle, FileText, Users, Shield, Phone } from 'lucide-react';
import { useAppConfig } from '../../lib/config';

interface HomeScreenProps {
  onHelpClick: () => void;
}

export default function HomeScreen({ onHelpClick }: HomeScreenProps) {
  const { config } = useAppConfig();
  return (
    <div className="h-full overflow-auto animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-16 animate-in slide-in-from-top-4 duration-700">
          <h1 className="text-5xl font-bold tracking-tight text-foreground mb-4">{config.homeTitle}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">{config.homeSubtitle}</p>
        </div>

        {/* Emergency Button - Full Width */}
        <button type="button"
          onClick={onHelpClick}
          className="w-full mb-12 py-8 px-8 bg-gradient-to-r from-destructive to-red-500 hover:from-destructive/90 hover:to-red-500/90 text-destructive-foreground rounded-xl transition-all active:scale-[0.98] flex flex-col sm:flex-row items-center justify-between gap-4 group cursor-pointer shadow-lg hover:shadow-xl"
        >
          <div className="flex items-center gap-4 flex-col sm:flex-row text-center sm:text-left">
            <div className="p-3 bg-destructive-foreground/20 rounded-lg flex-shrink-0 animate-pulse">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xl font-bold">{config.emergencyLabel}</div>
              <div className="text-sm opacity-90">{config.emergencySubtitle}</div>
            </div>
          </div>
          <AlertCircle className="w-6 h-6 opacity-70 group-hover:opacity-100 transition-all flex-shrink-0" />
        </button>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {/* Document Incidents Card */}
          <div className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:shadow-md hover:-translate-y-1 animate-in slide-in-from-left-4 duration-700 delay-100">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <FileText className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Document Incidents</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Securely record and store evidence. Save drafts, add timestamps, and control access.
            </p>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li>✓ Encrypted storage</li>
              <li>✓ Timeline tracking</li>
              <li>✓ Evidence upload</li>
            </ul>
          </div>

          {/* Support & Therapy Card */}
          <div className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:shadow-md hover:-translate-y-1 animate-in slide-in-from-right-4 duration-700 delay-200">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Support Network</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Connect with therapists, counselors, and support groups. Find resources that fit your needs.
            </p>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li>✓ Therapist directory</li>
              <li>✓ Support groups</li>
              <li>✓ 24/7 chat access</li>
            </ul>
          </div>

          {/* Safety Planning Card */}
          <div className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:shadow-md hover:-translate-y-1 animate-in slide-in-from-left-4 duration-700 delay-300">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Shield className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Safety Planning</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Create a personalized safety plan with emergency contacts and local resources.
            </p>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li>✓ Risk assessments</li>
              <li>✓ Emergency contacts</li>
              <li>✓ Shelter directory</li>
            </ul>
          </div>

          {/* Resources Card */}
          <div className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:shadow-md hover:-translate-y-1 animate-in slide-in-from-right-4 duration-700 delay-400">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <FileText className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Legal Resources</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Access guides on filing reports, court processes, and survivor rights.
            </p>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li>✓ FIR guidance</li>
              <li>✓ Court process</li>
              <li>✓ Survivor rights</li>
            </ul>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-card border border-border rounded-xl p-8 animate-in slide-in-from-bottom-4 duration-700 delay-500">
          <h4 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wide">Privacy & Control</h4>
          <p className="text-muted-foreground text-sm">{config.privacyText}</p>
        </div>
      </div>
    </div>
  );
}
