'use client';

import { useDoc, useFirestore } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect, useMemo } from 'react';
import { Save, Calendar, MapPin, Type, FileText, Settings } from 'lucide-react';

export default function AdminOverview() {
  const firestore = useFirestore();
  
  const configDocRef = useMemo(() => {
    if (!firestore) return null;
    return doc(firestore, 'config', 'main');
  }, [firestore]);

  const { data: config, loading } = useDoc(configDocRef);
  const [formData, setFormData] = useState<any>({
    title: '',
    subtitle: '',
    date: '',
    location: '',
    countdownTarget: '',
  });
  const { toast } = useToast();

  useEffect(() => {
    if (config) {
      setFormData(config);
    }
  }, [config]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configDocRef) return;

    try {
      await setDoc(configDocRef, formData, { merge: true });
      toast({
        title: "Settings Saved",
        description: "General conference details have been updated successfully.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-48 bg-muted rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64 bg-muted rounded"></div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black font-headline tracking-tight">Conference Settings</h1>
        <p className="text-muted-foreground mt-2">Manage global conference information and countdown details.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        <Card className="shadow-lg border-none">
          <CardHeader className="bg-primary/5 border-b">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-primary" />
              <CardTitle>Core Details</CardTitle>
            </div>
            <CardDescription>Main identity and messaging for the website.</CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="flex items-center gap-2">
                  <Type className="w-4 h-4 text-muted-foreground" />
                  Conference Title
                </Label>
                <Input 
                  id="title" 
                  value={formData.title || ''} 
                  onChange={(e) => setFormData({...formData, title: e.target.value})} 
                  placeholder="e.g. SustainTechCon 2026"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  Event Dates
                </Label>
                <Input 
                  id="date" 
                  value={formData.date || ''} 
                  onChange={(e) => setFormData({...formData, date: e.target.value})} 
                  placeholder="e.g. 6–7 March 2026"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subtitle" className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                Subtitle / Description
              </Label>
              <Textarea 
                id="subtitle" 
                value={formData.subtitle || ''} 
                onChange={(e) => setFormData({...formData, subtitle: e.target.value})} 
                placeholder="Brief description for the hero section..."
                className="min-h-[100px]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  Venue Location
                </Label>
                <Input 
                  id="location" 
                  value={formData.location || ''} 
                  onChange={(e) => setFormData({...formData, location: e.target.value})} 
                  placeholder="Full venue address"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="countdown" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  Countdown Target (ISO String)
                </Label>
                <Input 
                  id="countdown" 
                  type="datetime-local"
                  value={formData.countdownTarget ? formData.countdownTarget.substring(0, 16) : ''} 
                  onChange={(e) => setFormData({...formData, countdownTarget: e.target.value})} 
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="lg" className="px-8 font-bold gap-2 shadow-xl hover:scale-105 transition-all">
            <Save className="w-5 h-5" />
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
