
import Image from 'next/image';

const logos = [
  { src: "/College.png", alt: "College Logo" },
  { src: "/SDG.webp", alt: "SDG Logo" },
  { src: "/RC Updated.jpeg", alt: "Researcher Connect Logo" },
  { src: "/google_scholar.png", alt: "Google Scholar Logo" },
  { src: "/Elsevier.png", alt: "Elsevier Logo" },
  { src: "/scopus.png", alt: "Scopus Logo" },
  { src: "/logo3.png", alt: "Partner Logo" },
  { src: "/CLARIVATE.jpeg", alt: "Clarivate Logo" },
  { src: "/Entomology.jpeg", alt: "Entomology Logo" },
  { src: "/MRI INDIA.jpeg", alt: "MRI India Logo" },
];

export function Organizers() {
  return (
    <section id="organizers" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-black font-headline tracking-tight mb-4">
          POWERED BY <span className="text-primary">INDUSTRY LEADERS</span>
        </h2>
        <p className="text-muted-foreground font-medium uppercase tracking-[0.3em] text-xs">Organizers & Strategic Partners</p>
      </div>

      <div className="relative group">
        {/* Left/Right masks for smooth fade */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
        
        <div className="flex whitespace-nowrap animate-marquee py-12">
          {[...logos, ...logos].map((logo, index) => (
            <div 
              key={index} 
              className="flex-shrink-0 mx-8 md:mx-16 w-32 md:w-48 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer"
            >
              <div className="relative h-24 w-full">
                <Image 
                  src={logo.src} 
                  alt={logo.alt} 
                  fill
                  className="object-contain" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
