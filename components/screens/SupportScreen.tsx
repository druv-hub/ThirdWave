'use client';

import { MessageCircle, Users, BookOpen, Clock } from 'lucide-react';
import { useAppConfig } from '../../lib/config';

export default function SupportScreen() {
  const { config } = useAppConfig();
  const therapists = config.therapists;

  return (
    <div className="h-full overflow-auto animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12 animate-in slide-in-from-top-4 duration-700">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-3">Support Network</h1>
          <p className="text-muted-foreground">Connect with professionals and peers. You don't have to heal alone.</p>
        </div>

        {/* Crisis Chat - Primary */}
        <button type="button" onClick={() => alert('Opening crisis chat...')} className="w-full mb-12 p-8 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl transition-all text-left cursor-pointer hover:shadow-md hover:-translate-y-0.5 animate-in slide-in-from-bottom-4 duration-700 delay-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <MessageCircle className="w-8 h-8" />
              <div>
                <h3 className="text-lg font-bold">24/7 Crisis Chat</h3>
                <p className="text-sm opacity-90 mt-1">Talk to trained counselors anytime</p>
              </div>
            </div>
            <span className="text-sm font-semibold">Open Now</span>
          </div>
        </button>

        {/* Therapists Grid */}
        <div className="mb-12 animate-in slide-in-from-left-4 duration-700 delay-200">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Find a Therapist</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {therapists.map((therapist) => (
              <div key={therapist.id} className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
                <h3 className="font-bold text-foreground mb-1">{therapist.name}</h3>
                <p className="text-sm text-primary mb-4">{therapist.specialization}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {therapist.languages.map((lang) => (
                    <span key={lang} className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded">
                      {lang}
                    </span>
                  ))}
                </div>
                <button type="button" onClick={() => alert(`Booking appointment with ${therapist.name}`)} className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer">
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Support Groups */}
        <div className="mb-12 animate-in slide-in-from-right-4 duration-700 delay-300">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Support Groups</h2>
          <div className="p-8 bg-card border border-border rounded-xl hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-foreground mb-2">Peer Support Groups</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Connect with others sharing similar experiences. Moderated sessions every week.
                </p>
                <button type="button" onClick={() => alert('Viewing support group sessions')} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer">
                  View Sessions
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Coping Toolkit */}
        <div className="animate-in slide-in-from-bottom-4 duration-700 delay-400">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-6">Coping Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button type="button" onClick={() => alert('Opening grounding exercises')} className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 text-left cursor-pointer hover:shadow-md hover:-translate-y-0.5">
              <div className="p-2 bg-primary/10 rounded-lg w-fit mb-4">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div className="font-bold text-foreground mb-1">Grounding Exercises</div>
              <p className="text-sm text-muted-foreground">5-4-3-2-1 technique, body scans & more</p>
            </button>

            <button type="button" onClick={() => alert('Opening breathing exercises')} className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 text-left cursor-pointer hover:shadow-md hover:-translate-y-0.5">
              <div className="p-2 bg-primary/10 rounded-lg w-fit mb-4">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div className="font-bold text-foreground mb-1">Breathing Exercises</div>
              <p className="text-sm text-muted-foreground">Guided meditations for calm & focus</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
