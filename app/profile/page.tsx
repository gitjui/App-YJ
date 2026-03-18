"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, MapPin, Briefcase, Heart, Ruler, ArrowRight, LogOut } from "lucide-react";

function parseAboutMe(raw: string | null | undefined) {
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const user = data?.session?.user;
        if (!user || !user.email) {
          setError("Not signed in. Please sign in to view your profile.");
          setLoading(false);
          return;
        }

        const resp = await fetch(
          `/api/profile?email=${encodeURIComponent(user.email)}`
        );
        const payload = await resp.json();
        if (resp.ok && payload.profile) {
          setProfile(payload.profile);
        } else if (payload && payload.error) {
          setError(payload.error);
        } else {
          setError("No profile found. Please complete your signup first.");
        }
      } catch (err: any) {
        setError(err?.message ?? "Unexpected error");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <p className="text-muted-foreground">Loading profile…</p>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="max-w-md w-full bg-card p-6 rounded-2xl border border-border text-center">
          <h2 className="text-xl font-semibold mb-2">Profile</h2>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Link href="/login">
            <Button className="w-full">Go to Sign In</Button>
          </Link>
        </div>
      </div>
    );

  const extra = parseAboutMe(profile.about_me);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="yourjodi.com" width={40} height={40} className="rounded-full" />
            <span className="font-serif text-2xl font-bold text-foreground">
              yourjodi.com
            </span>
          </Link>
          <Button variant="ghost" size="sm" onClick={handleSignOut}>
            <LogOut className="w-4 h-4 mr-2" /> Sign out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 lg:py-12">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Title */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-foreground mb-1">
              Your Profile Summary
            </h1>
            <p className="text-muted-foreground">
              Here&apos;s what potential matches will see about you.
            </p>
          </div>

          {/* Basic Info Card */}
          <div className="bg-card rounded-2xl p-6 border border-border space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <User className="w-5 h-5 text-primary" /> Basic Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Name</span>
                <p className="font-medium">
                  {profile.first_name} {profile.last_name}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Email</span>
                <p className="font-medium">{profile.email}</p>
              </div>
              {extra.age && (
                <div>
                  <span className="text-muted-foreground">Age</span>
                  <p className="font-medium">{extra.age}</p>
                </div>
              )}
              {profile.phone && (
                <div>
                  <span className="text-muted-foreground">Phone</span>
                  <p className="font-medium">{profile.phone}</p>
                </div>
              )}
            </div>
          </div>

          {/* Location & Career Card */}
          <div className="bg-card rounded-2xl p-6 border border-border space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" /> Location &amp;
              Career
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {(profile.city || extra.location) && (
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Location</span>
                    <p className="font-medium">
                      {profile.city || extra.location}
                    </p>
                  </div>
                </div>
              )}
              {profile.company && (
                <div>
                  <span className="text-muted-foreground">Company</span>
                  <p className="font-medium">{profile.company}</p>
                </div>
              )}
              {profile.job_title && (
                <div>
                  <span className="text-muted-foreground">Job Title</span>
                  <p className="font-medium">{profile.job_title}</p>
                </div>
              )}
              {extra.linkedin && (
                <div>
                  <span className="text-muted-foreground">LinkedIn</span>
                  <p className="font-medium truncate">
                    <a
                      href={extra.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {extra.linkedin}
                    </a>
                  </p>
                </div>
              )}
            </div>
            {(extra.career_goals?.length > 0 ||
              profile.career_goals?.length > 0) && (
              <div>
                <span className="text-sm text-muted-foreground">
                  Career Goals
                </span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {(extra.career_goals || profile.career_goals || []).map(
                    (g: string, i: number) => (
                      <Badge key={i} variant="secondary">
                        {g}
                      </Badge>
                    )
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Partner Preferences Card */}
          <div className="bg-card rounded-2xl p-6 border border-border space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" /> Partner Preferences
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {extra.preference_companion && (
                <div>
                  <span className="text-muted-foreground">Looking for</span>
                  <p className="font-medium">{extra.preference_companion}</p>
                </div>
              )}
              {extra.partner_age_pref && (
                <div>
                  <span className="text-muted-foreground">
                    Preferred age range
                  </span>
                  <p className="font-medium">{extra.partner_age_pref}</p>
                </div>
              )}
              {extra.user_height && (
                <div className="flex items-start gap-2">
                  <Ruler className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Your height</span>
                    <p className="font-medium">{extra.user_height} cm</p>
                  </div>
                </div>
              )}
              {extra.partner_height && (
                <div className="flex items-start gap-2">
                  <Ruler className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">
                      Partner height pref
                    </span>
                    <p className="font-medium">{extra.partner_height} cm</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/signup" className="flex-1">
              <Button variant="outline" className="w-full">
                Edit Profile
              </Button>
            </Link>
            <Link href="/summary" className="flex-1">
              <Button variant="outline" className="w-full">
                Account Summary
              </Button>
            </Link>
            <Link href="/dashboard" className="flex-1">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Go to Dashboard <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
