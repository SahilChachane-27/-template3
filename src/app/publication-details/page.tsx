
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
            
            <div className="prose lg:prose-xl max-w-none text-muted-foreground space-y-6 text-justify">
              <p>
                {callForPapers.publicationDetails.description}
              </p>
              <p>
                To ensure maximum visibility and impact for your research, selected high-quality papers will be published in proceedings indexed by <span className="font-semibold text-primary">{callForPapers.publicationDetails.indexing}</span>.
              </p>
              <h2 className="text-2xl font-headline font-bold text-foreground">Review Process</h2>
              <p>
                All submitted papers will undergo a rigorous <span className="font-semibold">double-blind peer review</span> process by at least two independent reviewers. Submissions are checked for originality and plagiarism using industry-standard tools. Final acceptance is contingent on incorporating reviewer feedback and adhering to all formatting guidelines.
              </p>
              <h2 className="text-2xl font-headline font-bold text-foreground">Ethical Guidelines</h2>
              <p>
                We are committed to the highest standards of publication ethics. Authors must ensure their work is original and has not been published elsewhere. Any use of AI-generated content must be clearly disclosed and comply with the publisher's policies.
              </p>
            </div>

            <div className="pt-20">
                <h2 className="text-3xl font-headline font-bold text-foreground mb-8 text-center">Publishing Partners</h2>
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent>
                        {publishingPartners.map((partner, index) => (
                            <CarouselItem key={index} className="basis-1/2 md:basis-1/3 lg:basis-1/4">
                                <div className="p-1">
                                    <Card className="overflow-hidden bg-muted/50 border-0">
                                        <CardContent className="flex aspect-[4/3] items-center justify-center p-4">
                                            <Image 
                                                src={partner.image.imageUrl}
                                                alt={partner.name}
                                                width={150}
                                                height={100}
                                                className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                                                data-ai-hint={partner.image.imageHint}
                                            />
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="ml-12" />
                    <CarouselNext className="mr-12" />
                </Carousel>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
