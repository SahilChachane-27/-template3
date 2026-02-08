'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { 
  LayoutDashboard, 
  Settings, 
  Ticket, 
  LogOut, 
  Menu,
  X,
  User as UserIcon,
  ShieldCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const menuItems = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Conference Settings', href: '/admin/settings', icon: Settings },
  { label: 'Registration Fees', href: '/admin/tickets', icon: Ticket },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/login');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) return null;

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-900 text-white">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-2">
            <ShieldCheck className="w-8 h-8 text-accent" />
            <h1 className="text-xl font-black font-headline tracking-tighter">
            STC <span className="text-accent">ADMIN</span>
            </h1>
        </div>
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Control Panel v1.0</p>
      </div>
      
      <nav className="flex-grow px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "flex items-center gap-3 px-5 py-4 rounded-2xl transition-all duration-300",
                isActive 
                  ? "bg-accent text-slate-900 font-bold shadow-xl shadow-accent/20" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 mt-auto border-t border-white/5">
        <div className="flex items-center gap-3 px-4 py-3 mb-6 bg-white/5 rounded-2xl">
          <div className="bg-accent/20 p-2 rounded-xl">
            <UserIcon className="w-4 h-4 text-accent" />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-black text-slate-500 uppercase">Authenticated</p>
            <p className="text-xs font-bold truncate text-slate-200">{user.email}</p>
          </div>
        </div>
        <Button 
          variant="destructive" 
          className="w-full justify-center gap-3 h-12 rounded-2xl font-bold" 
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 h-screen sticky top-0 shadow-2xl z-50">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <div className="flex-grow flex flex-col">
        {/* Mobile Header */}
        <header className="md:hidden bg-slate-900 text-white p-4 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2">
             <ShieldCheck className="w-6 h-6 text-accent" />
             <h1 className="text-lg font-black font-headline">STC ADMIN</h1>
          </div>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72 border-none">
              <SidebarContent />
            </SheetContent>
          </Sheet>
        </header>

        <main className="flex-grow p-4 md:p-8 lg:p-12">
          <div className="max-w-7xl mx-auto animate-in fade-in duration-700 slide-in-from-bottom-4">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
