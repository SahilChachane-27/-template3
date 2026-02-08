import { CalendarCheck, Timer, Send, Bell, Ticket } from 'lucide-react';
import { schedules } from '@/lib/data';

const icons = [Send, Bell, Ticket, CalendarCheck, CalendarCheck];

export function Schedule() {
    return (
    <section id="schedules" className="py-24 md:py-32 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-24 max-w-4xl mx-auto space-y-4">
          <h2 className="font-headline text-4xl md:text-6xl font-black tracking-tighter">
            CRITICAL <span className="text-primary">TIMELINE</span>
          </h2>
          <p className="text-lg text-muted-foreground font-medium">
            Don't miss the milestones that matter. Stay ahead of the curve.
          </p>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-primary/10 -translate-x-1/2 hidden md:block" />
          
          <div className="space-y-16 md:space-y-24">
            {schedules.map((schedule, index) => {
              const Icon = icons[index % icons.length];
              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center group">
                  {/* Content Container - alternating left/right on desktop */}
                  <div className={`w-full md:w-1/2 px-4 md:px-12 ${index % 2 === 0 ? 'md:text-right' : 'md:order-last md:text-left'}`}>
                    <div className={`
                      bg-background p-8 rounded-3xl shadow-xl shadow-primary/5 border border-transparent 
                      hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 relative
                    `}>
                      <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                        <span className="text-xs font-black text-accent uppercase tracking-[0.3em] mb-2">Phase 0{index + 1}</span>
                        <h3 className="font-headline text-2xl font-black text-foreground mb-4">{schedule.topic}</h3>
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/5 text-primary font-bold text-lg`}>
                          <Timer className="w-5 h-5" />
                          {schedule.date}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Central Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-background border-4 border-primary flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-primary transition-all duration-500">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
