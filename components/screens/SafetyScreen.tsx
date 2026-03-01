'use client';

import { Phone, MapPin, AlertCircle, Plus, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function SafetyScreen() {
  const [contacts] = useState([
    { id: 1, name: 'Emergency Services', phone: '911' },
    { id: 2, name: 'Crisis Hotline', phone: '988' },
  ]);

  return (
    <div className="h-full overflow-auto animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12 animate-in slide-in-from-top-4 duration-700">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-3">Safety Planning</h1>
          <p className="text-muted-foreground">Create a personalized plan for your protection and well-being.</p>
        </div>

        {/* Main Content */}
        <div className="space-y-12">
        {/* Safety Check Banner */}
        <button type="button" onClick={() => alert('Starting safety assessment...')} className="w-full p-8 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl transition-all text-left cursor-pointer hover:shadow-md hover:-translate-y-0.5 animate-in slide-in-from-bottom-4 duration-700 delay-100">
          <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-4">
              <AlertCircle className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold">Quick Safety Assessment</h3>
                <p className="text-sm opacity-90 mt-1">Answer 3 questions about your current safety</p>
              </div>
            </div>
            <span className="text-sm font-semibold flex-shrink-0">Start</span>
          </div>
        </button>

        {/* Emergency Contacts */}
        <div className="animate-in slide-in-from-left-4 duration-700 delay-200">
          <div className="flex items-center justify-between mb-6 flex-col sm:flex-row gap-3">
            <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Emergency Contacts</h2>
            <button type="button" onClick={() => alert('Add new contact form will appear')} className="p-2 hover:bg-card rounded-md transition-colors cursor-pointer" title="Add contact">
              <Plus className="w-5 h-5 text-primary" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contacts.map((contact) => (
              <div key={contact.id} className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
                <h3 className="font-bold text-foreground mb-2">{contact.name}</h3>
                <p className="text-2xl font-mono text-primary mb-4">{contact.phone}</p>
                <button type="button" onClick={() => alert(`Calling ${contact.phone}`)} className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 cursor-pointer">
                  <Phone className="w-4 h-4" />
                  Call Now
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Plan Components */}
        <div className="animate-in slide-in-from-right-4 duration-700 delay-300">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Your Safety Plan</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button type="button" onClick={() => alert('Safe places form')} className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 text-left cursor-pointer hover:shadow-md hover:-translate-y-0.5">
              <div className="p-2 bg-primary/10 rounded-lg w-fit mb-4">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Safe Places</h3>
              <p className="text-sm text-muted-foreground">Document locations where you feel protected</p>
            </button>

            <button type="button" onClick={() => alert('Escape routes and resources')} className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 text-left cursor-pointer hover:shadow-md hover:-translate-y-0.5">
              <div className="p-2 bg-primary/10 rounded-lg w-fit mb-4">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Escape Routes</h3>
              <p className="text-sm text-muted-foreground">Emergency shelters and resources nearby</p>
            </button>

            <button type="button" onClick={() => alert('Action steps for your plan')} className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 text-left cursor-pointer hover:shadow-md hover:-translate-y-0.5">
              <div className="p-2 bg-primary/10 rounded-lg w-fit mb-4">
                <AlertCircle className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Action Steps</h3>
              <p className="text-sm text-muted-foreground">Personalized actions you can take</p>
            </button>
          </div>
        </div>

        {/* Shelter Directory */}
        <div className="p-8 bg-card border border-border rounded-xl animate-in slide-in-from-bottom-4 duration-700 delay-400">
          <div className="flex items-start gap-4 mb-4 flex-col sm:flex-row">
            <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-foreground mb-2">Shelter & NGO Directory</h3>
              <p className="text-sm text-muted-foreground">Find local shelters, organizations, and support services in your area.</p>
            </div>
          </div>
          <button type="button" onClick={() => alert('Opening shelter directory...')} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer">
            Search Directory
          </button>
        </div>
      </div>
    </div>
  </div>
  );
}
