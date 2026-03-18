"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Smartphone } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [profile, setProfile] = useState<any>(null);
  const [submittingProfile, setSubmittingProfile] = useState(false);

  useEffect(() => {
    setProfile(null);
    setStatus("");
  }, []);

  const handleSignIn = async () => {
    setStatus("Signing in...");
    try {
      const res = await supabase.auth.signInWithPassword({ email: identifier, password });
      if (res.error) {
        setStatus(String(res.error.message || res.error));
        return;
      }
      setStatus("Signed in — redirecting to account summary...");
      // redirect to account summary page
      window.location.href = (process.env.NEXT_PUBLIC_SITE_URL ?? window.location.origin) + "/summary";
    } catch (err: any) {
      setStatus(err?.message ?? "Signin error");
    }
  };

  const submitProfile = async (form: any) => {
    setSubmittingProfile(true);
    setStatus("");
    try {
      const body = JSON.stringify(form);
      const resp = await fetch("/api/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      const payload = await resp.json();
      if (!resp.ok) {
        setStatus(payload.error || "Unable to save profile");
      } else {
        setStatus("Profile saved — you'll receive verification steps soon.");
        // refresh profile view
        const q = form.email ? `email=${encodeURIComponent(form.email)}` : `phone=${encodeURIComponent(form.phone)}`;
        const resp2 = await fetch(`/api/profile?${q}`);
        const payload2 = await resp2.json();
        if (payload2 && payload2.profile) setProfile(payload2.profile);
      }
    } catch (err: any) {
      setStatus(err?.message ?? "Network error");
    } finally {
      setSubmittingProfile(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="yourjodi.com" width={40} height={40} className="rounded-full" />
            <span className="font-serif text-2xl font-bold text-foreground">yourjodi.com</span>
          </Link>
          <Link href="/signup">
            <Button variant="outline">Create Account</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Smartphone className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Profile</h1>
            <p className="text-muted-foreground">Enter email to view or submit your profile information on our page</p>
            <p className="mt-2 text-sm text-muted-foreground">After verification you'll be redirected to complete your details.</p>
          </div>

          <div className="bg-card rounded-2xl p-8 border border-border space-y-6">
            <div className="space-y-2">
              <Label htmlFor="identifier">Email Address</Label>
              <Input id="identifier" type="email" value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="name@company.com" className="w-full" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" className="w-full" />
            </div>

            <div className="flex gap-3">
              <Button onClick={handleSignIn} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground" disabled={!identifier.trim() || !password}>
                Sign In
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">{status}</div>
              <div className="flex gap-3">
                <Link href="/verification" className="text-sm text-primary hover:underline">
                  Verify email
                </Link>
                <Link href="/forgot-password" className="text-sm text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
            </div>
          </div>

          {/* Profile view and inline form */}
          <div className="mt-6 bg-card rounded-2xl p-6 border border-border text-center">
            <h2 className="font-semibold mb-2">Profile</h2>
            <p className="text-sm text-muted-foreground">Enter email to view or submit your profile information on our page</p>
            <p className="mt-3 text-xs text-muted-foreground">After verification you'll be redirected to complete your details.</p>
          </div>

          <div className="mt-6 text-center">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              <span>Secure login with Supabase OTP</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function InlineProfileForm({ initial, identifier, onSave, submitting }: any) {
  const techPlaces = ["Hitech City", "Madhapur", "Gachibowli", "Kondapur", "Banjara Hills", "Jubilee Hills"];
  const [fullName, setFullName] = useState(initial ? `${initial.first_name} ${initial.last_name}` : "");
  const [age, setAge] = useState((initial && (initial.about_me ? JSON.parse(String(initial.about_me || '{}')).age : undefined)) ?? "");
  const [linkedin, setLinkedin] = useState((initial && (initial.linkedin_url || (initial.about_me ? JSON.parse(String(initial.about_me || '{}')).linkedin : undefined))) ?? "");
  const [preferenceCompanion, setPreferenceCompanion] = useState((initial && (initial.about_me ? JSON.parse(String(initial.about_me || '{}')).preference_companion : undefined)) ?? "Friendship");
  const [careerGoals, setCareerGoals] = useState<string[]>((initial && initial.career_goals) ?? []);
  const [location, setLocation] = useState((initial && (initial.city || (initial.about_me ? JSON.parse(String(initial.about_me || '{}')).location : undefined))) ?? "Hitech City");
  const [partnerAgePref, setPartnerAgePref] = useState((initial && (initial.about_me ? JSON.parse(String(initial.about_me || '{}')).partner_age_pref : undefined)) ?? "25-30");
  const [userHeight, setUserHeight] = useState((initial && (initial.about_me ? JSON.parse(String(initial.about_me || '{}')).user_height : undefined)) ?? "");
  const [partnerHeight, setPartnerHeight] = useState((initial && (initial.about_me ? JSON.parse(String(initial.about_me || '{}')).partner_height : undefined)) ?? "");
  const [email, setEmail] = useState(initial?.email ?? identifier ?? "");
  const [agree, setAgree] = useState(!!initial?.agree_terms);

  // autosave draft
  useEffect(() => {
    const draft = { fullName, age, linkedin, preferenceCompanion, careerGoals, location, partnerAgePref, userHeight, partnerHeight, email, agree };
    try { localStorage.setItem('profile_draft', JSON.stringify(draft)); } catch {}
  }, [fullName, age, linkedin, preferenceCompanion, careerGoals, location, partnerAgePref, userHeight, partnerHeight, email, agree]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('profile_draft');
      if (raw) {
        const d = JSON.parse(raw);
        if (!fullName && d.fullName) setFullName(d.fullName);
        if (!age && d.age) setAge(d.age);
        if (!linkedin && d.linkedin) setLinkedin(d.linkedin);
        if (d.preferenceCompanion) setPreferenceCompanion(d.preferenceCompanion);
        if (d.careerGoals) setCareerGoals(d.careerGoals);
        if (!location && d.location) setLocation(d.location);
        if (d.partnerAgePref) setPartnerAgePref(d.partnerAgePref);
        if (d.userHeight) setUserHeight(d.userHeight);
        if (d.partnerHeight) setPartnerHeight(d.partnerHeight);
        if (!email && d.email) setEmail(d.email);
        if (d.agree) setAgree(d.agree);
      }
    } catch {}
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const [firstName, ...rest] = fullName.trim().split(/\s+/);
    const lastName = rest.join(" ");
    const payload = {
      firstName,
      lastName,
      email: email || "",
      age,
      linkedinUrl: linkedin || "",
      preferenceCompanion,
      careerGoals,
      location,
      partnerAgePref,
      userHeight,
      partnerHeight,
      agreeTerms: agree,
    };

    await onSave(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input value={fullName} onChange={(e:any)=>setFullName(e.target.value)} placeholder="Full name" />
        <Input value={age} onChange={(e:any)=>setAge(e.target.value)} placeholder="Age" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input value={linkedin} onChange={(e:any)=>setLinkedin(e.target.value)} placeholder="LinkedIn URL" />
        <select value={preferenceCompanion} onChange={(e:any)=>setPreferenceCompanion(e.target.value)} className="rounded-md border px-3 py-2">
          <option>Marriage within 1 year</option>
          <option>Marriage within 1 year</option>
          <option>Dating with intent of Marriage</option>
          <option>Serious Relationship</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input value={careerGoals.join(', ')} onChange={(e:any)=>setCareerGoals(e.target.value.split(',').map((s:any)=>s.trim()).filter(Boolean))} placeholder="Career goals (comma separated)" />
        <select value={location} onChange={(e:any)=>setLocation(e.target.value)} className="rounded-md border px-3 py-2">
          {techPlaces.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input value={partnerAgePref} onChange={(e:any)=>setPartnerAgePref(e.target.value)} placeholder="Preferred partner age range" />
        <Input value={userHeight} onChange={(e:any)=>setUserHeight(e.target.value)} placeholder="Your height (cm)" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input value={partnerHeight} onChange={(e:any)=>setPartnerHeight(e.target.value)} placeholder="Preferred partner height (cm)" />
        <Input value={email} onChange={(e:any)=>setEmail(e.target.value)} placeholder="Work email" />
      </div>
      <div className="flex items-center gap-2">
        <input id="agree" type="checkbox" checked={agree} onChange={(e:any)=>setAgree(e.target.checked)} />
        <label htmlFor="agree" className="text-sm text-muted-foreground">I agree to terms</label>
      </div>
      <div className="flex gap-3">
        <Button type="submit" className="flex-1" disabled={submitting}>{submitting ? 'Saving...' : 'Save Profile'}</Button>
      </div>
    </form>
  );
}
