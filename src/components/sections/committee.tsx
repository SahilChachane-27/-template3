import { Card, CardContent } from "@/components/ui/card";
import { committeeData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { User, ShieldCheck, Award, Mail } from "lucide-react";

const SectionHeader = ({ title, icon: Icon }: { title: string, icon: any }) => (
    <div className="flex flex-col items-center mb-10">
        <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="font-headline text-3xl font-black tracking-tight text-foreground uppercase">{title}</h3>
        <div className="w-12 h-1.5 bg-accent mt-2 rounded-full"></div>
    </div>
);

const MemberCard = ({ name, role, isHighlighted }: { name: string, role: string, isHighlighted?: boolean }) => (
    <Card className={cn(
        "group relative overflow-hidden transition-all duration-300 border-none",
        isHighlighted 
            ? "bg-primary text-white shadow-2xl scale-105 z-10" 
            : "bg-background hover:bg-secondary/50 shadow-lg hover:shadow-xl"
    )}>
        <CardContent className="p-8 text-center flex flex-col items-center justify-center min-h-[160px]">
            <div className={cn(
                "w-12 h-12 rounded-full mb-4 flex items-center justify-center transition-colors",
                isHighlighted ? "bg-white/20" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
            )}>
                <User className="w-6 h-6" />
            </div>
            <p className="font-black text-xl mb-1 tracking-tight">{name}</p>
            <p className={cn(
                "text-sm font-medium uppercase tracking-wider",
                isHighlighted ? "text-accent" : "text-muted-foreground"
            )}>{role}</p>
        </CardContent>
    </Card>
);

const ContactCard = ({ name, role }: { name: string, role: string }) => (
    <Card className="bg-background border-none shadow-md hover:shadow-primary/10 transition-all duration-300 border-l-4 border-accent">
        <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent/10 text-accent">
                <Mail className="w-5 h-5" />
            </div>
            <div className="text-left">
                <p className="font-bold text-lg text-foreground leading-none mb-1">{name}</p>
                <p className="text-xs font-black text-primary uppercase tracking-widest">{role}</p>
            </div>
        </CardContent>
    </Card>
);

export function Committee() {
  return (
    <section id="committee" className="py-24 md:py-32 bg-slate-50/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-24 max-w-3xl mx-auto space-y-4">
          <h2 className="font-headline text-4xl md:text-6xl font-black tracking-tighter">
            THE <span className="text-primary">COUNCIL</span>
          </h2>
          <p className="text-lg text-muted-foreground font-medium italic">
            "Bringing together global expertise to shape a sustainable digital frontier."
          </p>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </div>

        {/* Leadership - Chief Patrons */}
        <div className="mb-24">
            <SectionHeader title={committeeData.chiefPatrons.title} icon={ShieldCheck} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
                {committeeData.chiefPatrons.members.map((member, i) => (
                    <MemberCard key={i} {...member} isHighlighted={i === 0} />
                ))}
            </div>
        </div>

        {/* Executive - General Chief & Convener */}
        <div className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="space-y-8">
              <SectionHeader title={committeeData.generalChief.title} icon={Award} />
              <MemberCard {...committeeData.generalChief.members[0]} isHighlighted />
            </div>
            <div className="space-y-8">
              <SectionHeader title={committeeData.convener.title} icon={Award} />
              <MemberCard {...committeeData.convener.members[0]} isHighlighted />
            </div>
          </div>
        </div>

        {/* Patrons Grid */}
        <div className="mb-24">
            <SectionHeader title={committeeData.patrons.title} icon={User} />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {committeeData.patrons.members.map((member, i) => <MemberCard key={i} {...member} />)}
            </div>
        </div>

        {/* Advisory Committee - Distinct Style */}
        <div className="mb-24 bg-white rounded-3xl p-8 md:p-16 shadow-xl shadow-primary/5">
            <SectionHeader title={committeeData.advisoryCommittee.title} icon={ShieldCheck} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {committeeData.advisoryCommittee.members.map((member, i) => (
                    <div key={i} className="p-4 rounded-xl hover:bg-primary/5 transition-colors border border-transparent hover:border-primary/10">
                        <p className="font-bold text-base text-foreground mb-0.5">{member.name}</p>
                        <p className="text-xs text-primary font-black uppercase tracking-tight">{member.role}</p>
                    </div>
                ))}
            </div>
        </div>
        
        {/* Correspondence Contacts */}
        <div className="max-w-6xl mx-auto">
            <SectionHeader title={committeeData.correspondenceContact.title} icon={Mail} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {committeeData.correspondenceContact.members.map((member, i) => (
                    <ContactCard key={i} {...member} />
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}
