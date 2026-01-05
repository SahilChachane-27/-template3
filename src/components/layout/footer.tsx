import Link from 'next/link';
import Image from 'next/image';
import { socialLinks, contactInfo, navLinks } from '@/lib/data';
import * as Icons from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

/* ===================== */
/* Dynamic Lucide Icon   */
/* ===================== */
type IconName = keyof typeof Icons;

const Icon = ({
  name,
  ...props
}: {
  name: IconName;
} & LucideProps) => {
  const LucideIcon = Icons[name] as React.FC<LucideProps>;
  return <LucideIcon {...props} />;
};

/* ===================== */
/* Footer Component      */
/* ===================== */
export function Footer() {
  const bgImage = PlaceHolderImages.find(
    (img) => img.id === 'testimonials-background'
  );

  return (
    <footer className="bg-secondary text-secondary-foreground py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-12 gap-8 mb-10">
          
          {/* Column 1: About & Logo */}
          <div className="col-span-12 md:col-span-4 flex flex-col items-start text-left">
             <Image
                src="/reframed_logo-preview.png"
                alt="SustainTechCon Logo"
                width={160}
                height={40}
                className="h-10 w-40 object-contain invert mb-4"
              />
              <p className="text-sm text-muted-foreground mb-6">
                The premier international conference on sustainable technologies and intelligent systems.
              </p>
               <div className="flex gap-3 mt-auto">
                {socialLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors p-2 bg-background/50 rounded-md"
                  >
                    <Icon
                      name={link.icon as IconName}
                      className="h-5 w-5"
                    />
                    <span className="sr-only">{link.name}</span>
                  </Link>
                ))}
              </div>
          </div>


          {/* Column 2: Quick Links */}
          <div className="col-span-12 md:col-span-4 flex flex-col items-start text-left">
            <h2 className="font-headline text-xl md:text-2xl font-bold mb-4 text-primary">
              Quick Links
            </h2>
            <nav className="grid grid-cols-2 gap-x-8 gap-y-2">
              {navLinks.map((link) =>
                link.isDropdown
                  ? link.subLinks?.map((subLink) => (
                      <Link
                        key={subLink.href}
                        href={subLink.href}
                        className="text-sm text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap py-1"
                      >
                        {subLink.label}
                      </Link>
                    ))
                  : (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap py-1"
                      >
                        {link.label}
                      </Link>
                    )
              )}
            </nav>
          </div>

          {/* Column 3: Get in Touch */}
          <div className="col-span-12 md:col-span-4 flex flex-col items-start text-left">
            <h2 className="font-headline text-xl md:text-2xl font-bold mb-4 text-primary">
              Get in Touch
            </h2>
            <div className="space-y-4 w-full">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex items-start gap-4">
                   <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary/20 shrink-0 mt-1">
                      <Icon
                        name={info.icon as IconName}
                        className="h-4 w-4 text-primary"
                      />
                    </div>
                    <div>
                        <p className="font-semibold text-foreground">{info.title}</p>
                        <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                            {info.value}
                        </p>
                    </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} – SustainTechCon by Researcher Connect
            Innovation & Impact Pvt Ltd
          </p>
        </div>
      </div>
    </footer>
  );
}
