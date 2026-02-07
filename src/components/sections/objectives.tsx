
import { objectives } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

const Icon = ({ name, className }: { name: string; className?: string }) => {
  const LucideIcon = (Icons as any)[name];
  if (!LucideIcon) return <Icons.Target className={className} />;
  return <LucideIcon className={className} />;
};

export function Objectives() {
  return (
    <section id="objectives" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter">
            CONFERENCE <span className="text-primary">OBJECTIVES</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Empowering innovation through strategic goals and collaborative excellence.
          </p>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {objectives.map((objective, index) => (
            <Card 
              key={index} 
              className="group border-none shadow-xl shadow-primary/5 hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 bg-background overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity pointer-events-none">
                <Icon name={objective.icon} className="h-32 w-32" />
              </div>
              
              <CardContent className="p-8 relative z-10">
                <div className="mb-6 inline-flex p-4 rounded-2xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  <Icon name={objective.icon} className="h-8 w-8" />
                </div>
                
                <h3 className="text-2xl font-bold font-headline mb-4 group-hover:text-primary transition-colors">
                  {objective.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {objective.description}
                </p>
              </CardContent>
              
              {/* Bottom decorative bar */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-700" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
