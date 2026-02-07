
import { preamble } from "@/lib/data";
import { Quote } from "lucide-react";

export function Preamble() {
  return (
    <section id="preamble" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="bg-primary/10 p-4 rounded-2xl">
              <Quote className="h-8 w-8 text-primary fill-primary/20" />
            </div>
          </div>
          
          <div className="text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-black font-headline tracking-tight text-foreground">
              {preamble.title}
            </h2>
            
            <div className="relative">
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent rounded-full hidden md:block" />
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-justify md:text-center italic font-medium">
                "{preamble.content}"
              </p>
            </div>
            
            <div className="flex justify-center pt-4">
              <div className="h-1.5 w-24 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
