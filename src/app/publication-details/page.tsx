import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { callForPapers, publishingPartners } from "@/lib/data";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Landmark, FileText, Scale, Award } from "lucide-react";

export default function PublicationDetailsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-24 md:pt-28">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h1 className="text-4xl md:text-6xl font-black font-headline text-primary tracking-tighter">PUBLICATION DETAILS</h1>
              <div className="w-24 h-1.5 bg-accent mx-auto rounded-full" />
            </div>
            
            <div className="bg-slate-50 rounded-3xl p-8 md:p-12 mb-16 shadow-inner">
              <div className="prose lg:prose-xl max-w-none text-muted-foreground space-y-8 text-justify font-medium leading-relaxed">
                <p className="first-letter:text-5xl first-letter:font-black first-letter:text-primary first-letter:mr-3 first-letter:float-left">
                  {callForPapers.publicationDetails.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8 border-t border-slate-200">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-primary">
                      <Landmark className="h-6 w-6" />
                      <h3 className="text-xl font-black uppercase tracking-tight">Indexing & Visibility</h3>
                    </div>
                    <p>
                      To ensure maximum visibility and impact for your research, selected high-quality papers will be published in proceedings indexed by 
                      <span className="font-bold text-foreground"> {callForPapers.publicationDetails.indexing}</span>. This ensures that your work enters the global research ecosystem with the highest credibility.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-primary">
                      <Award className="h-6 w-6" />
                      <h3 className="text-xl font-black uppercase tracking-tight">Peer Review Integrity</h3>
                    </div>
                    <p>
                      All submitted papers will undergo a rigorous <span className="font-bold text-foreground">double-blind peer review</span> process. Our committee maintains the highest standards of academic integrity, checking every submission for originality and plagiarism using industry-standard tools.
                    </p>
                  </div>
                </div>

                <div className="pt-8 space-y-4">
                   <div className="flex items-center gap-3 text-primary">
                      <Scale className="h-6 w-6" />
                      <h3 className="text-xl font-black uppercase tracking-tight">Ethical Standards</h3>
                    </div>
                    <p>
                      We are committed to the highest standards of publication ethics. Authors must ensure their work is original and has not been published elsewhere. Any use of AI-generated content must be clearly disclosed and comply with the publisher's strict policies on computational authorship.
                    </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partners Marquee - Styled as a sleek block */}
        <div className="py-24 bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent" />
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <h2 className="text-3xl font-black font-headline mb-16 text-center tracking-tight">STRATEGIC PUBLISHING PARTNERS</h2>
            
            <div className="max-w-6xl mx-auto relative group">
              <Carousel
                  opts={{
                      align: "start",
                      loop: true,
                  }}
                  className="w-full"
              >
                  <CarouselContent>
                      {publishingPartners.map((partner, index) => (
                          <CarouselItem key={index} className="basis-1/2 md:basis-1/3 lg:basis-1/6">
                              <div className="px-4 py-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors mx-2 h-32">
                                  <Image 
                                      src={partner.image.imageUrl}
                                      alt={partner.name}
                                      width={140}
                                      height={80}
                                      className="object-contain h-12 w-auto brightness-0 invert opacity-60 hover:opacity-100 transition-all duration-300"
                                      data-ai-hint={partner.image.imageHint}
                                  />
                              </div>
                          </CarouselItem>
                      ))}
                  </CarouselContent>
                  
                  {/* Stable Navigation - Inside Container */}
                  <div className="hidden md:block">
                    <CarouselPrevious className="absolute -left-6 top-1/2 -translate-y-1/2 h-12 w-12 bg-white/10 hover:bg-accent border-none text-white transition-all shadow-xl" />
                    <CarouselNext className="absolute -right-6 top-1/2 -translate-y-1/2 h-12 w-12 bg-white/10 hover:bg-accent border-none text-white transition-all shadow-xl" />
                  </div>
              </Carousel>
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
