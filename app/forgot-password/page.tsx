"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, KeyRound, CheckCircle2, ArrowLeft, Eye, EyeOff, Shield } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-8">
          <p className="text-muted-foreground">Loading…</p>
        </div>
      }
    >
      <ForgotPassword />
    </Suspense>
  );
}

/** Password strength checker */
function getPasswordStrength(pw: string): { label: string; color: string; percent: number } {
  if (!pw) return { label: "", color: "", percent: 0 };
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { label: "Weak", color: "bg-red-500", percent: 20 };
  if (score <= 2) return { label: "Fair", color: "bg-orange-500", percent: 40 };
  if (score <= 3) return { label: "Good", color: "bg-yellow-500", percent: 60 };
  if (score <= 4) return { label: "Strong", color: "bg-green-500", percent: 80 };
  return { label: "Very strong", color: "bg-green-600", percent: 100 };
}

function ForgotPassword() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const isResetMode = searchParams.get("reset") === "true";

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "info">("info");
  const [loading, setLoading] = useState(false);
  const [linkSent, setLinkSent] = useState(false);

  // New password fields (shown after user clicks reset link in email)
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  // Listen for PASSWORD_RECOVERY event (user arrived via reset link)
  const [recoveryReady, setRecoveryReady] = useState(isResetMode);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setRecoveryReady(true);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const setMsg = (text: string, type: "success" | "error" | "info" = "info") => {
    setStatus(text);
    setStatusType(type);
  };

  // Step 1 – send the reset email via Supabase auth link
  const handleSendResetLink = async () => {
    setMsg("");
    if (!email) return setMsg("Please provide your email address.", "error");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setMsg("Please enter a valid email address.", "error");

    setLoading(true);
    try {
      // Supabase will send a magic link / password reset link to this email.
      // The link redirects back here with tokens in the hash fragment.
      const redirectTo =
        (process.env.NEXT_PUBLIC_SITE_URL ?? window.location.origin) +
        "/auth/callback";
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo,
      });
      if (error) {
        setMsg(String(error.message || error), "error");
      } else {
        setLinkSent(true);
        setMsg(
          "Password reset link sent! Check your inbox (and spam folder).",
          "success"
        );
      }
    } catch (err: any) {
      setMsg(err?.message ?? "Error sending reset link", "error");
    } finally {
      setLoading(false);
    }
  };

  // Step 2 – set new password (after clicking email link)
  const handleUpdatePassword = async () => {
    setMsg("");
    if (!newPassword || newPassword.length < 6) {
      return setMsg("Password must be at least 6 characters.", "error");
    }
    if (newPassword !== confirmPassword) {
      return setMsg("Passwords do not match.", "error");
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (error) {
        setMsg(String(error.message || error), "error");
      } else {
        setPasswordUpdated(true);
        setMsg("Password updated successfully!", "success");
      }
    } catch (err: any) {
      setMsg(err?.message ?? "Error updating password", "error");
    } finally {
      setLoading(false);
    }
  };

  const strength = getPasswordStrength(newPassword);

  // Status banner colors
  const statusColors =
    statusType === "success"
      ? "bg-green-50 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-300 dark:border-green-800"
      : statusType === "error"
        ? "bg-red-50 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800"
        : "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800";

  // --- UI ---
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="yourjodi.com" width={40} height={40} className="rounded-full" />
            <span className="font-serif text-2xl font-bold text-foreground">yourjodi.com</span>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="sm">Sign In</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* ── Recovery mode: set new password ── */}
          {recoveryReady && !passwordUpdated ? (
            <div className="bg-card rounded-2xl p-8 border border-border space-y-5">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <KeyRound className="w-7 h-7 text-primary" />
                </div>
                <h1 className="text-2xl font-serif font-bold text-foreground mb-1">
                  Set a New Password
                </h1>
                <p className="text-sm text-muted-foreground">
                  Choose a strong password for your account.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e: any) => setNewPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {/* Password strength bar */}
                  {newPassword && (
                    <div className="space-y-1">
                      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${strength.color}`}
                          style={{ width: `${strength.percent}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">Strength: {strength.label}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e: any) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {confirmPassword && newPassword !== confirmPassword && (
                    <p className="text-xs text-red-500">Passwords do not match</p>
                  )}
                </div>

                <Button
                  onClick={handleUpdatePassword}
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={loading || !newPassword || newPassword !== confirmPassword}
                >
                  {loading ? "Updating…" : "Update Password"}
                </Button>
              </div>

              {status && (
                <div className={`rounded-lg border p-3 text-sm ${statusColors}`}>
                  {status}
                </div>
              )}
            </div>
          ) : passwordUpdated ? (
            /* ── Success state ── */
            <div className="bg-card rounded-2xl p-8 border border-border text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h1 className="text-2xl font-serif font-bold text-foreground">
                Password Updated!
              </h1>
              <p className="text-muted-foreground">
                Your password has been changed successfully. You can now sign in
                with your new password.
              </p>

              {status && (
                <div className={`rounded-lg border p-3 text-sm ${statusColors}`}>
                  {status}
                </div>
              )}

              <div className="flex flex-col gap-3">
                <Link href="/login">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Go to Sign In
                  </Button>
                </Link>
                <Link href="/summary">
                  <Button variant="outline" className="w-full">
                    View Account Summary
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            /* ── Default: request reset link ── */
            <div className="bg-card rounded-2xl p-8 border border-border space-y-5">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-7 h-7 text-primary" />
                </div>
                <h1 className="text-2xl font-serif font-bold text-foreground mb-1">
                  Forgot Password
                </h1>
                <p className="text-sm text-muted-foreground">
                  Enter your email and we&apos;ll send you a Supabase authentication
                  link to reset your password.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e: any) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    onKeyDown={(e: any) => e.key === "Enter" && handleSendResetLink()}
                  />
                </div>

                <Button
                  onClick={handleSendResetLink}
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={loading || linkSent}
                >
                  {loading
                    ? "Sending…"
                    : linkSent
                      ? "Link Sent ✓"
                      : "Send Reset Link"}
                </Button>

                {linkSent && (
                  <Button
                    variant="ghost"
                    onClick={() => { setLinkSent(false); setMsg(""); }}
                    className="w-full text-sm"
                  >
                    Didn&apos;t receive it? Send again
                  </Button>
                )}
              </div>

              {status && (
                <div className={`rounded-lg border p-3 text-sm ${statusColors}`}>
                  {status}
                </div>
              )}

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
                <Shield className="w-3.5 h-3.5 text-primary" />
                <span>Secure authentication powered by Supabase</span>
              </div>

              <div className="text-center pt-2 border-t border-border">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
