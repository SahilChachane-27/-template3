
'use client';

import { useCollection, useFirestore } from '@/firebase';
import { collection, doc, writeBatch, getDocs } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect, useMemo } from 'react';
import { Save, RefreshCw, Ticket as TicketIcon } from 'lucide-react';
import { tickets as defaultTickets } from '@/lib/data';

export default function TicketManagement() {
  const firestore = useFirestore();
  
  const ticketsRef = useMemo(() => {
    if (!firestore) return null;
    return collection(firestore, 'stc_admin_tickets');
  }, [firestore]);

  const { data: tickets, loading } = useCollection(ticketsRef);
  const [localTickets, setLocalTickets] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (tickets) {
      setLocalTickets(tickets);
    }
  }, [tickets]);

  const handlePriceChange = (id: string, field: 'earlyBird' | 'lateBird', subField: 'usd' | 'inr', value: string) => {
    setLocalTickets(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          [field]: {
            ...t[field],
            [subField]: value
          }
        };
      }
      return t;
    }));
  };

  const handleSaveAll = async () => {
    if (!firestore || !ticketsRef) return;
    setSaving(true);
    const batch = writeBatch(firestore);

    try {
      localTickets.forEach(ticket => {
        const docRef = doc(firestore, 'stc_admin_tickets', ticket.id);
        const { id, ...data } = ticket;
        batch.set(docRef, data, { merge: true });
      });
      await batch.commit();
      toast({
        title: "STC Pricing Updated",
        description: "Registration fees have been synchronized with STC Admin collections.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Sync Error",
        description: error.message,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleInitialize = async () => {
    if (!firestore || !ticketsRef) return;
    
    try {
      const snapshot = await getDocs(ticketsRef);
      if (!snapshot.empty) {
        toast({
          title: "STC Notice",
          description: "STC Admin ticket collection already populated.",
        });
        return;
      }

      const batch = writeBatch(firestore);
      defaultTickets.forEach((t, i) => {
        const id = `ticket-${i}`;
        const docRef = doc(firestore, 'stc_admin_tickets', id);
        batch.set(docRef, t);
      });
      await batch.commit();
      toast({
        title: "STC Initialized",
        description: "STC Admin ticket collections have been seeded.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Init Error",
        description: error.message,
      });
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-8 w-64 bg-muted rounded"></div>
        <div className="h-[400px] bg-muted rounded"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-headline tracking-tight">STC Registration Fees</h1>
          <p className="text-muted-foreground mt-2">Manage pricing within STC Admin Collections.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleInitialize} className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Seed STC Data
          </Button>
          <Button onClick={handleSaveAll} disabled={saving} className="gap-2 font-bold shadow-lg">
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save STC Changes"}
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-xl overflow-hidden">
        <CardHeader className="bg-primary/5 border-b">
          <div className="flex items-center gap-3">
            <TicketIcon className="w-5 h-5 text-primary" />
            <CardTitle>STC Pricing Matrix</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="font-bold py-5 px-6">Category</TableHead>
                <TableHead className="text-center font-bold">Early (USD)</TableHead>
                <TableHead className="text-center font-bold">Early (INR)</TableHead>
                <TableHead className="text-center font-bold">Late (USD)</TableHead>
                <TableHead className="text-center font-bold">Late (INR)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {localTickets.map((ticket) => (
                <TableRow key={ticket.id} className="hover:bg-slate-50/30 transition-colors">
                  <TableCell className="font-semibold py-5 px-6">{ticket.type}</TableCell>
                  <TableCell className="p-4">
                    <Input 
                      className="text-center font-mono"
                      value={ticket.earlyBird.usd}
                      onChange={(e) => handlePriceChange(ticket.id, 'earlyBird', 'usd', e.target.value)}
                    />
                  </TableCell>
                  <TableCell className="p-4">
                    <Input 
                      className="text-center font-mono"
                      value={ticket.earlyBird.inr}
                      onChange={(e) => handlePriceChange(ticket.id, 'earlyBird', 'inr', e.target.value)}
                    />
                  </TableCell>
                  <TableCell className="p-4">
                    <Input 
                      className="text-center font-mono"
                      value={ticket.lateBird.usd}
                      onChange={(e) => handlePriceChange(ticket.id, 'lateBird', 'usd', e.target.value)}
                    />
                  </TableCell>
                  <TableCell className="p-4">
                    <Input 
                      className="text-center font-mono"
                      value={ticket.lateBird.inr}
                      onChange={(e) => handlePriceChange(ticket.id, 'lateBird', 'inr', e.target.value)}
                    />
                  </TableCell>
                </TableRow>
              ))}
              {localTickets.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-40 text-center text-muted-foreground italic">
                    No STC tickets found. Seed data to begin.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
