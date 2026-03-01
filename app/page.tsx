'use client';

import { useState } from 'react';
import HomeScreen from '@/components/screens/HomeScreen';
import DocumentScreen from '@/components/screens/DocumentScreen';
import SupportScreen from '@/components/screens/SupportScreen';
import SafetyScreen from '@/components/screens/SafetyScreen';
import MoreScreen from '@/components/screens/MoreScreen';
import EmergencyExit from '@/components/EmergencyExit';
import { Home, FileText, Heart, Shield, MoreHorizontal } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'document' | 'support' | 'safety' | 'more'>('home');
  const [showEmergencyView, setShowEmergencyView] = useState(false);

  if (showEmergencyView) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-primary/50 flex items-center justify-center z-50 p-4 transition-opacity duration-300 animate-in fade-in">
        <div className="text-center px-4 max-w-md w-full animate-in slide-in-from-bottom-4 duration-300">
          <h1 className="text-4xl font-bold text-primary-foreground mb-4">Crisis Support</h1>
          <p className="text-xl text-primary-foreground/90 mb-8">Help is available 24/7</p>
          <div className="space-y-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg">
              <p className="text-primary-foreground font-medium">National Suicide Prevention Lifeline</p>
              <p className="text-primary-foreground text-2xl font-bold mt-1">988</p>
            </div>
            <button
              type="button"
              onClick={() => setShowEmergencyView(false)}
              className="px-6 py-3 bg-gradient-to-r from-primary-foreground to-primary-foreground/90 text-primary rounded-lg font-medium hover:from-primary-foreground/90 hover:to-primary-foreground/80 transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg"
            >
              Return to Safety
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background text-foreground flex-col">
      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-6">
            <div className="flex items-end gap-2 sm:gap-3">
              <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-md bg-primary/20 flex items-center justify-center flex-shrink-0">
                <div className="w-3 sm:w-4 h-3 sm:h-4 bg-primary rounded-sm" />
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold tracking-tight">SafeSpace</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">Support & Safety Platform</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="transition-all duration-300 ease-in-out">
            {activeTab === 'home' && <HomeScreen onHelpClick={() => setShowEmergencyView(true)} />}
            {activeTab === 'document' && <DocumentScreen />}
            {activeTab === 'support' && <SupportScreen />}
            {activeTab === 'safety' && <SafetyScreen />}
            {activeTab === 'more' && <MoreScreen />}
          </div>
        </div>

        {/* Bottom Tab Navigation */}
        <div className="border-t border-border bg-card/50 backdrop-blur-sm sticky bottom-0 z-40">
          <div className="max-w-7xl mx-auto px-2 sm:px-8">
            <div className="flex items-center justify-start gap-0 overflow-x-auto">
              <NavTab
                icon={Home}
                label="Home"
                active={activeTab === 'home'}
                onClick={() => setActiveTab('home')}
              />
              <NavTab
                icon={FileText}
                label="Records"
                active={activeTab === 'document'}
                onClick={() => setActiveTab('document')}
              />
              <NavTab
                icon={Heart}
                label="Support"
                active={activeTab === 'support'}
                onClick={() => setActiveTab('support')}
              />
              <NavTab
                icon={Shield}
                label="Safety"
                active={activeTab === 'safety'}
                onClick={() => setActiveTab('safety')}
              />
              <NavTab
                icon={MoreHorizontal}
                label="More"
                active={activeTab === 'more'}
                onClick={() => setActiveTab('more')}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Exit Button */}
      <EmergencyExit onClick={() => setShowEmergencyView(true)} />
    </div>
  );
}

interface NavTabProps {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
}

function NavTab({ icon: Icon, label, active, onClick }: NavTabProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-4 text-sm font-medium transition-all duration-200 border-b-2 whitespace-nowrap cursor-pointer ${
        active
          ? 'border-primary text-primary bg-primary/5'
          : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30'
      }`}
      aria-current={active ? 'page' : undefined}
    >
      <Icon size={18} />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
