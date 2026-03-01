'use client';

import { AlertCircle } from 'lucide-react';
import { useAppConfig } from '../lib/config';

interface EmergencyExitProps {
  onClick: () => void;
}

export default function EmergencyExit({ onClick }: EmergencyExitProps) {
  const { config } = useAppConfig();
  const title = config?.emergencyLabel ?? 'Emergency Exit - Click to hide this app';
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-4 p-4 bg-gradient-to-br from-destructive to-red-600 hover:from-destructive/90 hover:to-red-600/90 text-destructive-foreground rounded-full shadow-xl transition-all duration-300 hover:scale-110 z-50 animate-pulse"
      title={title}
      aria-label="Emergency exit button"
    >
      <AlertCircle className="w-5 h-5" />
    </button>
  );
}
