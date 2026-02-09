'use client';

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Ticket, FileText, ChevronDown } from "lucide-react";

import { heroData as staticHeroData } from "@/lib/data";
import { Countdown } from "./countdown";
import { Button } from "../ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useDoc, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { useMemo } from "react";

export function Hero() {
  const firestore = useFirestore();
  
  const configDocRef = useMemo(() => {
    if (!firestore) return null;
    return doc(firestore, 'stc_admin_config', 'settings');
  }, [firestore]);

  const { data: remoteHeroData, loading } = useDoc(configDocRef);
  
  // Merge remote data with static defaults
  const data = {
    ...staticHeroData,
    ...(remoteHeroData || {})
  };

  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt="Conference Background"
            fill
            priority
            className="object-cover object-center scale-105"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        {/* Layered overlays for depth and legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/40 to-background" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center pt-24 pb-12">
        <div className="max-w-5xl w-full text-center space-y-8 md:space-y-12">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white text-xs md:text-sm font-bold tracking-widest uppercase animate-in fade-in slide-in-from-top-4 duration-700">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
            1st International Conference
          </div>

          {/* Main Headline */}
          <div className="space-y-4 md:space-y-6">
            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white leading-[0.9] drop-shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
              {data.title.split(' ')[0]}<br />
              <span className="text-accent">{data.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-medium max-w-3xl mx-auto leading-relaxed px-4">
              {data.subtitle}
            </p>
          </div>

          {/* Info Grid */}
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-white py-4">
            <div className="flex flex-col items-center gap-2 group">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-accent/20 group-hover:border-accent/40 transition-all duration-300">
                <CalendarDays className="h-7 w-7 text-accent" />
              </div>
              <div className="text-center">
                <p className="text-[10px] text-white/50 font-black uppercase tracking-widest mb-0.5">Dates</p>
                <p className="text-lg font-bold">{data.date}</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 group">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-accent/20 group-hover:border-accent/40 transition-all duration-300">
                <MapPin className="h-7 w-7 text-accent" />
              </div>
              <div className="text-center">
                <p className="text-[10px] text-white/50 font-black uppercase tracking-widest mb-0.5">Venue</p>
                <p className="text-lg font-bold">{data.location}</p>
              </div>
            </div>
          </div>

          {/* Countdown Section */}
          <div className="pt-4 md:pt-8 animate-in fade-in duration-1000 delay-300">
            <p className="text-[10px] md:text-xs font-black text-white/40 uppercase tracking-[0.4em] mb-6">Countdown to Kickoff</p>
            <Countdown targetDate={data.countdownTarget} />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 md:pt-12">
            <Button asChild size="lg" className="h-14 px-10 rounded-full text-base font-bold shadow-2xl shadow-primary/40 hover:scale-105 transition-transform">
              <Link href="/registration">
                <Ticket className="mr-2 h-5 w-5" />
                Register Now
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 px-10 rounded-full border-white/30 bg-white/5 text-white hover:bg-white hover:text-primary backdrop-blur-md text-base font-bold shadow-xl hover:scale-105 transition-transform"
            >
              <Link href="/call-for-papers">
                <FileText className="mr-2 h-5 w-5" />
                Submit Paper
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white/30" />
      </div>
    </section>
  );
}
