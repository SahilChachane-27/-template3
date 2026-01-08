
import { CalendarCheck } from 'lucide-react';
import { schedules } from '@/lib/data';

export function Schedule() {
    return (
    <section id="schedules" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            <span className="text-primary">Important</span> Dates
          </h2>
          <p className="text-lg text-muted-foreground mt-3">
            Mark your calendar for these key submission and event dates to ensure you don't miss any deadlines for SustainTechCon 2026.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* The vertical line */}
            <div className="absolute left-6 md:left-1/2 w-0.5 h-full bg-border -translate-x-1/2"></div>
            
            <div className="space-y-12">
              {schedules.map((schedule, index) => (
                <div key={index} className="relative flex items-center group">
                  {/* Circle on the line */}
                  <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 w-5 h-5 bg-primary rounded-full border-4 border-muted/30 transition-transform duration-300 group-hover:scale-125"></div>

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:ml-auto'}`}>
                    <div className="bg-background p-6 rounded-xl shadow-lg border border-transparent hover:border-primary/50 transition-all duration-300 ml-12 md:ml-0">
                      <div className="flex items-center gap-4">
                        <CalendarCheck className="w-6 h-6 text-primary shrink-0"/>
                        <div>
                          <p className="font-headline text-lg font-bold text-foreground">{schedule.topic}</p>
                          <p className="text-base font-semibold text-primary">{schedule.date}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
