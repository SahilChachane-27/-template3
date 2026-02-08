import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { speakers } from '@/lib/data';
import { Linkedin, Twitter, Globe } from 'lucide-react';

export function Speakers() {
  return (
    <section id="speakers" className="py-24 md:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="font-headline text-4xl md:text-6xl font-black tracking-tighter">
            KEYNOTE <span className="text-primary">VISIONARIES</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Join the conversation with industry titans and academic pioneers redefining the future of sustainable technology.
          </p>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <Card key={index} className="group overflow-hidden border-none bg-background shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-4">
              <CardContent className="p-0 relative">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={speaker.image.imageUrl}
                    alt={`Portrait of ${speaker.name}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    data-ai-hint={speaker.image.imageHint}
                  />
                  {/* Social Overlay */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-accent hover:text-white transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-accent hover:text-white transition-colors">
                      <Twitter className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-accent hover:text-white transition-colors">
                      <Globe className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6 space-y-2 text-center relative bg-background">
                  {/* Decorative badge */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                    Invited Talk
                  </div>
                  
                  <h3 className="text-xl font-black font-headline text-foreground tracking-tight pt-2">
                    {speaker.name}
                  </h3>
                  <p className="text-sm text-primary font-bold uppercase tracking-wider">
                    {speaker.title}
                  </p>
                  
                  {speaker.bio && (
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {speaker.bio}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
