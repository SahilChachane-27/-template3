
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { callForPapers, publishingPartners } from "@/lib/data";
import { CheckCircle, ShieldCheck, Microscope, Award } from "lucide-react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const DetailCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode}) => (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-lg">
                {icon}
            </div>
            <CardTitle className="font-headline text-2xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
);


export default function PublicationDetailsPage() {

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-24 md:pt-28">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Publication Details</h1>
              <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                {callForPapers.publicationDetails.description}
              </p>
            </div>
            
            <div className="space-y-8">
                <DetailCard icon={<Award className="h-7 w-7 text-primary" />} title="Indexing">
                    <p className="text-muted-foreground">
                        Selected high-quality papers will be published in proceedings indexed by <span className="font-semibold text-primary">{callForPapers.publicationDetails.indexing}</span>. This ensures maximum visibility and impact for your research.
                    </p>
                </DetailCard>

                <DetailCard icon={<Microscope className="h-7 w-7 text-primary" />} title="Review Process">
                    <ul className="list-disc pl-5 space-y-3 text-muted-foreground">
                        <li>All submitted papers will undergo a rigorous <span className="font-semibold">double-blind peer review</span> process by at least two independent reviewers.</li>
                        <li>Submissions will be checked for originality and plagiarism using industry-standard tools.</li>
                        <li>Final acceptance is contingent on incorporating reviewer feedback and adhering to all formatting guidelines.</li>
                    </ul>
                </DetailCard>

                 <DetailCard icon={<ShieldCheck className="h-7 w-7 text-primary" />} title="Ethical Guidelines">
                     <p className="text-muted-foreground">
                        We are committed to the highest standards of publication ethics. Authors must ensure their work is original and has not been published elsewhere. Any use of AI-generated content must be clearly disclosed and comply with the publisher's policies.
                    </p>
                </DetailCard>

                <div className="pt-12">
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
        </div>
      </main>
      <Footer />
    </div>
  );
}
