
import { testimonials } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter">
            VOICES OF <span className="text-primary">SUCCESS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Hear from our community of researchers, industry leaders, and innovators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-secondary/30 border-none shadow-none relative p-8 md:p-12 overflow-hidden group">
              <Quote className="absolute -top-4 -left-4 h-24 w-24 text-primary/5 group-hover:text-primary/10 transition-colors" />
              <CardContent className="p-0 relative z-10 space-y-6">
                <p className="text-xl md:text-2xl font-medium leading-relaxed italic text-foreground/80">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-primary/10">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-lg text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-primary font-semibold uppercase tracking-wider">Conference Contributor</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
