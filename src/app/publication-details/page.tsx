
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
import { Landmark, FileText, Scale } from "lucide-react";

export default function PublicationDetailsPage() {

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-24 md:pt-28">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Publication Details</h1>
            </div>
            
            <div className="prose lg:prose-xl max-w-none text-muted-foreground space-y-6 text-justify mb-16">
              <p>
                {callForPapers.publicationDetails.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Landmark className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-headline font-bold">Indexing</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    To ensure maximum visibility and impact for your research, selected high-quality papers will be published in proceedings indexed by <span className="font-semibold text-primary">{callForPapers.publicationDetails.indexing}</span>.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-headline font-bold">Review Process</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    All submitted papers will undergo a rigorous <span className="font-semibold">double-blind peer review</span> process. Submissions are checked for originality and plagiarism using industry-standard tools.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Scale className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-headline font-bold">Ethical Guidelines</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    We are committed to the highest standards of publication ethics. Authors must ensure their work is original. Any use of AI-generated content must be clearly disclosed.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <div className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-headline font-bold text-foreground mb-12 text-center">Publishing Partners</h2>
            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full max-w-6xl mx-auto"
            >
                <CarouselContent>
                    {publishingPartners.map((partner, index) => (
                        <CarouselItem key={index} className="basis-1/3 md:basis-1/4 lg:basis-1/6">
                            <div className="p-4 flex justify-center">
                                <Image 
                                    src={partner.image.imageUrl}
                                    alt={partner.name}
                                    width={120}
                                    height={60}
                                    className="object-contain h-16 w-auto grayscale transition-all duration-300 hover:grayscale-0"
                                    data-ai-hint={partner.image.imageHint}
                                />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="ml-0" />
                <CarouselNext className="mr-0" />
            </Carousel>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
