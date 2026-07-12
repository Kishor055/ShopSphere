
"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUser, useFirestore } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, Phone, MapPin, Shield, Trash2, Camera, Loader2, Save } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';

export default function ProfilePage() {
  const { user, loading: authLoading } = useUser();
  const { firestore } = useFirestore();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    displayName: '',
    phoneNumber: '',
    email: ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        displayName: user.displayName || '',
        phoneNumber: (user as any).phoneNumber || '',
        email: user.email || ''
      });
    }
  }, [user]);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !user) return;

    setLoading(true);
    const userRef = doc(firestore, 'users', user.uid);
    const updateData = {
      displayName: formData.displayName,
      phoneNumber: formData.phoneNumber
    };

    updateDoc(userRef, updateData)
      .then(() => {
        toast({ title: "Profile Updated", description: "Your global ShopSphere settings have been saved." });
        setIsEditing(false);
      })
      .catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: userRef.path,
          operation: 'update',
          requestResourceData: updateData,
        } satisfies SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  if (!user) return <div className="p-20 text-center">Please log in to view your profile.</div>;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="relative group">
              <Avatar className="w-32 h-32 rounded-[2rem] border-4 border-white shadow-2xl">
                <AvatarImage src={(user as any).avatar} />
                <AvatarFallback className="bg-primary text-white text-4xl font-bold">
                  {user.displayName?.charAt(0) || user.email?.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 bg-white p-3 rounded-2xl shadow-xl border hover:bg-gray-50 transition-colors">
                <Camera className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-headline font-bold">{user.displayName || 'ShopSphere Explorer'}</h1>
              <p className="text-muted-foreground flex items-center justify-center md:justify-start gap-2 mt-1">
                <Mail className="w-4 h-4" /> {user.email}
              </p>
              <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full border border-primary/20">
                  ShopSphere Plus Member
                </span>
                <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest rounded-full border border-accent/20">
                  Elite Tier
                </span>
              </div>
            </div>
            <Button 
              variant={isEditing ? "ghost" : "outline"} 
              className="rounded-xl h-12 font-bold px-6"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Cancel Editing' : 'Edit Profile'}
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card className="rounded-[2.5rem] border-none shadow-xl glass-card overflow-hidden">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-headline font-bold flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" /> Personal Information
                  </CardTitle>
                  <CardDescription>Update your personal details and contact info.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <form onSubmit={handleUpdateProfile} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input 
                          disabled={!isEditing} 
                          value={formData.displayName}
                          onChange={(e) => setFormData({...formData, displayName: e.target.value})}
                          className="h-12 rounded-xl bg-secondary/30"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Phone Number</Label>
                        <Input 
                          disabled={!isEditing} 
                          value={formData.phoneNumber}
                          onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                          placeholder="+1 (555) 000-0000"
                          className="h-12 rounded-xl bg-secondary/30"
                        />
                      </div>
                    </div>
                    {isEditing && (
                      <Button className="w-full h-12 rounded-xl font-bold gap-2" disabled={loading} type="submit">
                        {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Save className="w-4 h-4" />} Save Profile Changes
                      </Button>
                    )}
                  </form>
                </CardContent>
              </Card>

              <Card className="rounded-[2.5rem] border-none shadow-xl glass-card">
                <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-headline font-bold flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" /> Saved Addresses
                    </CardTitle>
                    <CardDescription>Manage your delivery locations.</CardDescription>
                  </div>
                  <Button variant="ghost" className="text-primary font-bold">Add New</Button>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-4">
                  <div className="p-6 border border-primary/20 bg-primary/5 rounded-2xl flex items-center justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold">Home</h4>
                          <span className="text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded-full uppercase">Default</span>
                        </div>
                        <p className="text-sm text-muted-foreground">123 Silicon Valley Blvd, San Francisco, CA 94107</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="rounded-[2.5rem] border-none shadow-xl glass-card">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-headline font-bold flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" /> Account Security
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-4">
                  <Button variant="outline" className="w-full h-12 rounded-xl justify-start gap-3">
                    <Shield className="w-4 h-4 text-emerald-500" /> Change Password
                  </Button>
                  <Button variant="outline" className="w-full h-12 rounded-xl justify-start gap-3">
                    <User className="w-4 h-4 text-blue-500" /> Multi-factor Auth
                  </Button>
                  <Button variant="outline" className="w-full h-12 rounded-xl justify-start gap-3 text-destructive hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20">
                    <Trash2 className="w-4 h-4" /> Deactivate Account
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
