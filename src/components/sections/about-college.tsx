import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

export function AboutCollege() {
    const collegeImage = PlaceHolderImages.find(img => img.id === 'college-building');

  return (
    <section id="about-college" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              About the <span className="text-primary">Hosting College</span>
            </h2>
            <div className="text-muted-foreground space-y-4 text-justify">
              <p>
                Vasantdada Patil Pratishthan’s College of Engineering & Visual Arts (VPPCOE&VA) is one of the top private engineering colleges in Mumbai, established in 1990. Approved by AICTE, DTE, and DOA, the college is accredited by NAAC with an 'A' grade.
              </p>
              <p>
                Its Computer Engineering and Information Technology programs are accredited by the National Board of Accreditation (NBA), highlighting its commitment to academic excellence and providing top-class education in science and technology.
              </p>
            </div>
             <Button asChild>
                <Link href="/about/college">
                    Learn More <ArrowRight className="ml-2" />
                </Link>
            </Button>
          </div>
          <div className="relative h-80 md:h-full w-full rounded-lg overflow-hidden shadow-2xl group">
            {collegeImage && (
                <Image
                    src="/college.JPG"
                    alt="Vasantdada Patil Pratishthan’s College of Engineering & Visual Arts"
                    fill
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={collegeImage.imageHint}
                />
            )}
             <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
