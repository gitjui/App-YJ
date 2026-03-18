"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Mail,
  CheckCircle2,
  Shield,
  ArrowRight,
  ArrowLeft,
  Loader2,
} from "lucide-react";

export default function VerificationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-8">
          <p className="text-muted-foreground">Loading…</p>
        </div>
      }
    >
      <Verification />
    </Suspense>
  );
}

function Verification() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const emailParam = searchParams.get("email") ?? "";

  const [email, setEmail] = useState(emailParam);
  const [status, setStatus] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [sending, setSending] = useState(false);

  // Check if user is already signed in (already verified)
  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (data?.session?.user) {
        setIsVerified(true);
      }
    })();
  }, []);

  // Listen for auth state change (user clicked link in email)
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN") {
        setIsVerified(true);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleResend = async () => {
    if (!email) {
      setStatus("Please enter your email address.");
      return;
    }
    setSending(true);
    setStatus("");
    try {
      const redirectTo =
        (process.env.NEXT_PUBLIC_SITE_URL ?? window.location.origin) +
        "/auth/callback";
      const { error } = await supabase.auth.resend({
        type: "signup",
        email,
        options: { emailRedirectTo: redirectTo },
      });
      if (error) {
        setStatus(error.message);
      } else {
        setStatus("Verification email sent! Check your inbox.");
      }
    } catch (err: any) {
      setStatus(err?.message ?? "Error sending email");
    } finally {
      setSending(false);
    }
  };

  if (isVerified) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="yourjodi.com" width={40} height={40} className="rounded-full" />
              <span className="font-serif text-2xl font-bold text-foreground">yourjodi.com</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <div className="bg-card rounded-2xl p-8 border border-border text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>

              <h1 className="text-2xl font-serif font-bold text-foreground">
                Email Verified!
              </h1>
              <p className="text-muted-foreground">
                Your account is verified and ready to go.
              </p>

              <div className="flex flex-col gap-3">
                <Link href="/summary">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    View Account Summary <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/profile">
                  <Button variant="outline" className="w-full">
                    View Profile
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="yourjodi.com" width={40} height={40} className="rounded-full" />
            <span className="font-serif text-2xl font-bold text-foreground">yourjodi.com</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-2xl p-8 border border-border text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Mail className="w-8 h-8 text-primary" />
            </div>

            <h1 className="text-2xl font-serif font-bold text-foreground">
              Verify Your Email
            </h1>

            <p className="text-muted-foreground">
              Enter your email below to resend the verification link. Click the
              link in the email to activate your account.
            </p>

            <div className="space-y-3 text-left">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e: any) => setEmail(e.target.value)}
                placeholder="name@company.com"
              />
            </div>

            <Button
              onClick={handleResend}
              className="w-full bg-primary hover:bg-primary/90"
              disabled={sending || !email}
            >
              {sending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending…
                </>
              ) : (
                "Resend Verification Email"
              )}
            </Button>

            {status && (
              <p className="text-sm text-muted-foreground">{status}</p>
            )}

            <div className="bg-secondary/30 rounded-xl p-4 text-sm text-muted-foreground space-y-2">
              <p className="font-medium text-foreground">Tips</p>
              <ul className="text-left space-y-1 list-disc list-inside">
                <li>Check your spam or junk folder</li>
                <li>The link expires after 24 hours</li>
                <li>Make sure you signed up with this email</li>
              </ul>
            </div>

            <div className="pt-3 border-t border-border flex flex-col gap-2">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-1 text-sm text-primary hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign Up
              </Link>
              <Link
                href="/login"
                className="text-sm text-primary hover:underline"
              >
                Already verified? Sign in
              </Link>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Shield className="w-3.5 h-3.5 text-primary" />
              <span>Secure authentication powered by Supabase</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
