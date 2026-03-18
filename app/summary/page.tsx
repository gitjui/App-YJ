"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User,
  MapPin,
  Briefcase,
  Heart,
  Ruler,
  ArrowRight,
  LogOut,
  Mail,
  Phone,
  Calendar,
  Shield,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Settings,
} from "lucide-react";

function parseAboutMe(raw: string | null | undefined) {
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export default function SummaryPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [authUser, setAuthUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const user = data?.session?.user;
        if (!user || !user.email) {
          setError("Not signed in. Please sign in to view your account summary.");
          setLoading(false);
          return;
        }

        setAuthUser(user);

        const resp = await fetch(
          `/api/profile?email=${encodeURIComponent(user.email)}`
        );
        const payload = await resp.json();
        if (resp.ok && payload.profile) {
          setProfile(payload.profile);
        }
        // It's OK if no profile exists — we still show auth info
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
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading your summary…</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="max-w-md w-full bg-card p-8 rounded-2xl border border-border text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-950 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7 text-red-500" />
          </div>
          <h2 className="text-xl font-serif font-semibold">Account Summary</h2>
          <p className="text-sm text-muted-foreground">{error}</p>
          <Link href="/login">
            <Button className="w-full bg-primary hover:bg-primary/90">Go to Sign In</Button>
          </Link>
        </div>
      </div>
    );

  const extra = profile ? parseAboutMe(profile.about_me) : {};
  const createdAt = authUser?.created_at
    ? new Date(authUser.created_at).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;
  const lastSignIn = authUser?.last_sign_in_at
    ? new Date(authUser.last_sign_in_at).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="yourjodi.com" width={40} height={40} className="rounded-full" />
            <span className="font-serif text-2xl font-bold text-foreground">yourjodi.com</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/profile">
              <Button variant="ghost" size="sm">
                <User className="w-4 h-4 mr-2" /> Profile
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" /> Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 lg:py-12">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Title */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-foreground mb-1">
              Account Summary
            </h1>
            <p className="text-muted-foreground">
              Overview of your account, authentication, and profile details.
            </p>
          </div>

          {/* Authentication Info Card */}
          <div className="bg-card rounded-2xl p-6 border border-border space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-primary" /> Authentication
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-muted-foreground mt-0.5" />
                <div>
                  <span className="text-muted-foreground">Email</span>
                  <p className="font-medium">{authUser?.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
                <div>
                  <span className="text-muted-foreground">Email Verified</span>
                  <p className="font-medium">
                    {authUser?.email_confirmed_at ? (
                      <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300">
                        Verified
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300">
                        Pending
                      </Badge>
                    )}
                  </p>
                </div>
              </div>
              {createdAt && (
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Account Created</span>
                    <p className="font-medium">{createdAt}</p>
                  </div>
                </div>
              )}
              {lastSignIn && (
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Last Sign In</span>
                    <p className="font-medium">{lastSignIn}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-muted-foreground mt-0.5" />
                <div>
                  <span className="text-muted-foreground">Auth Provider</span>
                  <p className="font-medium capitalize">
                    {authUser?.app_metadata?.provider ?? "email"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Info Card (only if profile exists) */}
          {profile ? (
            <>
              {/* Basic Info */}
              <div className="bg-card rounded-2xl p-6 border border-border space-y-4">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" /> Profile Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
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
                    <div className="flex items-start gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <div>
                        <span className="text-muted-foreground">Phone</span>
                        <p className="font-medium">{profile.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Location & Career */}
              <div className="bg-card rounded-2xl p-6 border border-border space-y-4">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" /> Location &amp; Career
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  {(profile.city || extra.location) && (
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <div>
                        <span className="text-muted-foreground">Location</span>
                        <p className="font-medium">{profile.city || extra.location}</p>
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
                {(extra.career_goals?.length > 0 || profile.career_goals?.length > 0) && (
                  <div>
                    <span className="text-sm text-muted-foreground">Career Goals</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {(extra.career_goals || profile.career_goals || []).map(
                        (g: string, i: number) => (
                          <Badge key={i} variant="secondary">{g}</Badge>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Partner Preferences */}
              <div className="bg-card rounded-2xl p-6 border border-border space-y-4">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" /> Partner Preferences
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  {extra.preference_companion && (
                    <div>
                      <span className="text-muted-foreground">Looking for</span>
                      <p className="font-medium">{extra.preference_companion}</p>
                    </div>
                  )}
                  {extra.partner_age_pref && (
                    <div>
                      <span className="text-muted-foreground">Preferred age range</span>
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
                        <span className="text-muted-foreground">Partner height pref</span>
                        <p className="font-medium">{extra.partner_height} cm</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            /* No profile yet */
            <div className="bg-card rounded-2xl p-6 border border-border text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-950 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="font-semibold">Profile Not Complete</h3>
              <p className="text-sm text-muted-foreground">
                You&apos;re signed in but haven&apos;t completed your profile yet.
                Complete your profile to start matching!
              </p>
              <Link href="/signup">
                <Button className="bg-primary hover:bg-primary/90">
                  Complete Profile <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          )}

          {/* Quick Actions */}
          <div className="bg-card rounded-2xl p-6 border border-border space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" /> Quick Actions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link href="/profile">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <User className="w-4 h-4" /> View Full Profile
                </Button>
              </Link>
              <Link href="/forgot-password">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <KeyRound className="w-4 h-4" /> Change Password
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Heart className="w-4 h-4" /> Go to Dashboard
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Settings className="w-4 h-4" /> Edit Profile
                </Button>
              </Link>
            </div>
          </div>

          {/* Footer note */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Shield className="w-3.5 h-3.5 text-primary" />
              <span>Your data is securely stored with Supabase authentication</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
