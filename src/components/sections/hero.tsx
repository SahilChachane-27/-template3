import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";

import { heroData } from "@/lib/data";
import { Countdown } from "./countdown";
import { Button } from "../ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <section
      id="home"
      className="relative h-screen min-h-[700px] md:min-h-[800px] w-full flex items-center justify-center text-white"
    >
      {/* Banner Image */}
      <div className="absolute inset-0">
        {heroImage && (
            <Image
            src={heroImage.imageUrl}
            alt="Hero Banner"
            fill
            priority
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            />
        )}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />


      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center p-4 w-full">
         <div className="max-w-4xl w-full bg-black/20 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-white/20 shadow-2xl">
            <div className="space-y-4 md:space-y-6 text-center md:text-left">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
                {heroData.title}
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-white/80">
                {heroData.subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-sm sm:text-base md:gap-4 text-white/90">
                <div className="flex items-center gap-2 backdrop-blur-sm px-3 py-1.5 rounded-md">
                  <CalendarDays className="h-4 w-4 text-accent" />
                  <span className="font-semibold">{heroData.date}</span>
                </div>

                <div className="flex items-center gap-2 backdrop-blur-sm px-3 py-1.5 rounded-md">
                  <MapPin className="h-4 w-4 text-accent" />
                  <span className="font-semibold">{heroData.location}</span>
                </div>
              </div>

              <div className="py-4 md:py-6">
                <Countdown targetDate={heroData.countdownTarget} />
              </div>

              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <Button asChild size="lg">
                  <Link href="/registration">Register Now</Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/50 bg-white/20 text-white hover:bg-white hover:text-primary backdrop-blur-sm"
                >
                  <Link href="/call-for-papers">Submit Paper</Link>
                </Button>
              </div>
            </div>
          </div>
      </div>
    </section>
  );
}
