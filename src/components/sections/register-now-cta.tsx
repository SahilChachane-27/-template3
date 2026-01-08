import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Ticket } from 'lucide-react';

export function RegisterNowCta() {
  return (
    <section className="relative bg-secondary py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-accent/70"></div>
        <div className="absolute inset-0 bg-[url('/pattern.svg')] bg-repeat opacity-5"></div>
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-white">
          <div className='text-center md:text-left'>
            <h2 className="font-headline text-4xl font-bold">
              Ready to Join Us?
            </h2>
            <p className="mt-2 text-white/80 max-w-2xl">
              Secure your spot at SustainTechCon 2026 and be part of the future of sustainable technology.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button 
              asChild 
              size="lg" 
              variant="outline"
              className="bg-white text-primary border-2 border-white hover:bg-white/90 hover:text-primary hover:border-white/90 shadow-2xl scale-105 hover:scale-110 transition-transform duration-300"
            >
              <Link href="/registration">
                <Ticket className="mr-2 h-5 w-5" />
                Register Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
