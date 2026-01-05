"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, ChevronDown, X } from "lucide-react";
import * as Icons from "lucide-react";
import type { LucideProps } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

/* ================= ICON HELPER ================= */
const Icon = ({
  name,
  ...props
}: {
  name: keyof typeof Icons;
} & LucideProps) => {
  const LucideIcon = Icons[name] as React.FC<LucideProps>;
  return <LucideIcon {...props} />;
};

/* ================= LOGO ================= */
const Logo = () => (
  <Link href="/" className="flex items-center gap-2">
    <Image
      src="/reframed_logo-preview.png"
      alt="SustainTechCon Logo"
      width={160}
      height={40}
      className="h-10 w-40 object-contain invert"
      priority
    />
  </Link>
);

/* ================= HEADER ================= */
export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 z-50 w-full transition-all duration-300",
      scrolled ? "bg-background/80 backdrop-blur-sm shadow-md" : "bg-transparent"
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Logo />

        {/* ================= DESKTOP NAV ================= */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.isDropdown ? (
              <div key={link.label} className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                  <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>

                <div className="absolute left-0 hidden min-w-[220px] pt-2 group-hover:block">
                  <div className="rounded-md bg-secondary shadow-lg py-2 border border-border">
                    {link.subLinks?.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* ================= RIGHT SIDE ================= */}
        <div className="hidden md:flex items-center gap-4">
            <Button asChild size="sm">
                <Link href="/registration">Register</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
                <Link href="/call-for-papers">Submit Paper</Link>
            </Button>
        </div>

        {/* ================= MOBILE MENU ================= */}
        <div className="md:hidden">
          {isClient && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open Menu">
                  <Menu className="h-6 w-6 text-foreground" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="bg-background w-full">
                <SheetHeader className="flex flex-row justify-between items-center">
                    <Logo />
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <X className="h-6 w-6" />
                        </Button>
                    </SheetTrigger>
                </SheetHeader>

                <div className="flex flex-col gap-6 p-6">
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) =>
                      link.isDropdown ? (
                        <div key={link.label}>
                          <p className="text-lg font-semibold text-foreground">
                            {link.label}
                          </p>
                          <div className="ml-4 mt-2 flex flex-col gap-2">
                            {link.subLinks?.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-muted-foreground hover:text-primary transition-colors"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                        >
                          {link.label}
                        </Link>
                      )
                    )}
                  </nav>

                  <div className="flex flex-col gap-4 pt-8">
                    <Button asChild size="lg">
                        <Link href="/registration">Register Now</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                        <Link href="/call-for-papers">Submit Paper</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
}
