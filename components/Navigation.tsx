'use client';

import { Home, FileText, MessageCircle, Shield, MoreHorizontal } from 'lucide-react';

interface NavigationProps {
  activeTab: 'home' | 'document' | 'support' | 'safety' | 'more';
  onTabChange: (tab: 'home' | 'document' | 'support' | 'safety' | 'more') => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'document', icon: FileText, label: 'Document' },
    { id: 'support', icon: MessageCircle, label: 'Support' },
    { id: 'safety', icon: Shield, label: 'Safety' },
    { id: 'more', icon: MoreHorizontal, label: 'More' },
  ];

  return (
    <nav className="border-t border-border bg-card">
      <div className="flex items-center justify-around h-20">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id as any)}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                isActive
                  ? 'text-primary border-t-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-label={tab.label}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
