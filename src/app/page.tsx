
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Preamble } from "@/components/sections/preamble";
import { Objectives } from "@/components/sections/objectives";
import { AboutCollege } from "@/components/sections/about-college";
import { Organizers } from "@/components/sections/organizers";
import { RegisterNowCta } from "@/components/sections/register-now-cta";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background" id="top">
      <Header />
      <main className="flex-grow">
        <Hero />
        <div className="relative bg-background z-10">
          <Preamble />
          <RegisterNowCta />
          <AboutCollege />
          <Objectives />
          <Testimonials />
          <Organizers />
        </div>
      </main>
      <Footer />
      <Link href="#top" className="fixed bottom-6 right-6 z-50">
        <Button size="icon" className="h-12 w-12 rounded-full shadow-2xl bg-accent hover:bg-primary text-white border-none">
          <ArrowUp className="h-6 w-6" />
          <span className="sr-only">Back to Top</span>
        </Button>
      </Link>
    </div>
  );
}
