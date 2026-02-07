
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Ticket } from 'lucide-react';

export function RegisterNowCta() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent opacity-90" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent" />
      
      {/* Decorative floating elements */}
      <div className="absolute top-10 right-10 w-32 h-32 border-4 border-white/10 rounded-full animate-pulse" />
      <div className="absolute bottom-10 left-10 w-48 h-48 border-4 border-white/5 rounded-full" />

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold tracking-widest uppercase">
            Limited Seats Available
          </div>
          
          <div className="space-y-6">
            <h2 className="text-4xl md:text-7xl font-black font-headline text-white leading-tight">
              Ready to Shape <br /> the <span className="text-accent">Future?</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-medium">
              Join us at SustainTechCon 2026. Network with pioneers, present your vision, and lead the sustainable revolution.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <Button 
              asChild 
              size="lg" 
              className="h-16 px-12 rounded-full bg-white text-primary hover:bg-accent hover:text-white border-none shadow-2xl scale-110 hover:scale-115 transition-all duration-300 font-black text-lg"
            >
              <Link href="/registration">
                <Ticket className="mr-3 h-6 w-6" />
                GET YOUR PASS
                <ArrowRight className="ml-3 h-6 w-6" />
              </Link>
            </Button>
          </div>
          
          <p className="text-white/40 text-sm font-bold tracking-widest uppercase">
            Mumbai, India • March 2026
          </p>
        </div>
      </div>
    </section>
  );
}
