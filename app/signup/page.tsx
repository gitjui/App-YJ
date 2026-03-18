"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import {
  ArrowLeft,
  ArrowRight,
  Shield,
  Check,
  Briefcase,
  UserRound,
  Mail,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

const experienceOptions = ["0-2", "3-5", "5-8", "8+"];
const partnerAgeRanges = ["23-27", "25-30", "28-33", "30-36", "35+"];
const intentionOptions = [
  "Marriage within 1 year",
  "Marriage within 2 years",
  "Serious relationship first, then marriage",
  "Exploring with clear intention",
];

/** Password strength checker */
function getPasswordStrength(pw: string) {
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

type SignupStep = "form" | "verifying" | "confirmed";

export default function SignupPage() {
  const router = useRouter();
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const isCaptchaEnabled = Boolean(turnstileSiteKey);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [step, setStep] = useState<SignupStep>("form");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const techPlaces = ["Hitech City", "Madhapur", "Gachibowli", "Kondapur", "Banjara Hills", "Jubilee Hills"];
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    email: "",
    password: "",
    confirmPassword: "",
    linkedin: "",
    preferenceCompanion: "Friendship",
    careerGoals: [] as string[],
    location: techPlaces[0],
    partnerAgePref: "25-30",
    userHeight: "",
    partnerHeight: "",
    agreeTerms: false,
  });

  // Load draft from localStorage so users don't lose progress
  useEffect(() => {
    try {
      const raw = localStorage.getItem('signup_form_draft');
      if (raw) {
        const parsed = JSON.parse(raw);
        setFormData((prev) => ({ ...prev, ...parsed }));
      }
    } catch {}
  }, []);

  const updateFormData = (key: string, value: any) => {
    setFormData(prev => {
      const next = { ...prev, [key]: value };
      try { localStorage.setItem('signup_form_draft', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  // Check if already signed in → redirect to summary
  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (data?.session?.user) {
        router.replace("/summary");
      }
    })();
  }, [router]);

  // Listen for auth confirmation (user may click the email link in same browser)
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && step === "verifying") {
        setStep("confirmed");
      }
    });
    return () => subscription.unsubscribe();
  }, [step]);

  const handleCompleteSignup = async () => {
    setSubmitError("");

    // --- Validation ---
    if (!formData.fullName.trim()) {
      setSubmitError("Please provide your full name.");
      return;
    }
    if (!formData.email) {
      setSubmitError("Please provide your email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setSubmitError("Please enter a valid email address.");
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setSubmitError("Password must be at least 6 characters.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setSubmitError("Passwords do not match.");
      return;
    }
    if (!formData.agreeTerms) {
      setSubmitError("You must agree to the Terms and Privacy Policy.");
      return;
    }
    if (isCaptchaEnabled && !captchaToken) {
      setSubmitError("Please complete the captcha before submitting.");
      return;
    }

    const [firstName, ...lastNameParts] = formData.fullName.trim().split(/\s+/);
    const lastName = lastNameParts.join(" ");

    setIsSubmitting(true);
    setSubmitError("");

    try {
      // ── Step 1: Create Supabase auth user ──
      // Supabase sends a confirmation/verification email with a link.
      // The emailRedirectTo tells Supabase where to send the user after
      // they click the link in the email.
      const redirectTo =
        (process.env.NEXT_PUBLIC_SITE_URL ??
          (typeof window !== "undefined" ? window.location.origin : "")) +
        "/auth/callback";

      const authRes = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: redirectTo,
          data: {
            full_name: formData.fullName,
          },
        },
      });

      if (authRes.error) {
        setSubmitError(String(authRes.error.message || authRes.error));
        setIsSubmitting(false);
        return;
      }

      // Check if the user was auto-confirmed (Supabase project has email
      // confirmation disabled) or needs to verify their email.
      const isAutoConfirmed =
        authRes.data?.user?.email_confirmed_at != null ||
        authRes.data?.session != null;

      // ── Step 2: Save profile to user_signups table ──
      const payload = {
        firstName,
        lastName,
        email: formData.email,
        age: formData.age,
        linkedinUrl: formData.linkedin,
        preferenceCompanion: formData.preferenceCompanion,
        careerGoals: formData.careerGoals,
        city: formData.location || "hyderabad",
        partnerAgePref: formData.partnerAgePref,
        userHeight: formData.userHeight,
        partnerHeight: formData.partnerHeight,
        agreeTerms: formData.agreeTerms,
        captchaToken,
      };

      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const p = await response.json();
        setSubmitError(p.error ?? "Unable to save profile. Please try again.");
        setIsSubmitting(false);
        return;
      }

      // Clear saved draft
      try {
        localStorage.removeItem("signup_form_draft");
      } catch {}

      if (isAutoConfirmed) {
        // Email confirmation is disabled in Supabase — user is already signed in.
        // Redirect straight to summary.
        setStep("confirmed");
        setTimeout(() => router.push("/summary"), 1500);
      } else {
        // User needs to verify their email. Show the verification step.
        setStep("verifying");
      }
    } catch (err: any) {
      setSubmitError(err?.message ?? "Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    setSubmitError("");
    try {
      const redirectTo =
        (process.env.NEXT_PUBLIC_SITE_URL ?? window.location.origin) +
        "/auth/callback";
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: formData.email,
        options: { emailRedirectTo: redirectTo },
      });
      if (error) {
        setSubmitError(error.message);
      } else {
        setSubmitError("");
        // brief visual confirmation
        const el = document.getElementById("resend-status");
        if (el) {
          el.textContent = "Email sent!";
          setTimeout(() => {
            if (el) el.textContent = "";
          }, 3000);
        }
      }
    } catch (err: any) {
      setSubmitError(err?.message ?? "Error resending email");
    }
  };

  const strength = getPasswordStrength(formData.password);

  // ── Verification step UI ──
  if (step === "verifying") {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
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
                Check Your Email
              </h1>

              <p className="text-muted-foreground">
                We&apos;ve sent a verification link to
              </p>
              <p className="font-medium text-foreground">{formData.email}</p>
              <p className="text-sm text-muted-foreground">
                Click the link in the email to verify your account and complete
                signup. The link will redirect you back here automatically.
              </p>

              <div className="bg-secondary/30 rounded-xl p-4 text-sm text-muted-foreground space-y-2">
                <p className="font-medium text-foreground">Didn&apos;t get the email?</p>
                <ul className="text-left space-y-1 list-disc list-inside">
                  <li>Check your spam or junk folder</li>
                  <li>Make sure <strong>{formData.email}</strong> is correct</li>
                  <li>Wait a minute and try resending below</li>
                </ul>
              </div>

              <Button
                onClick={handleResendVerification}
                variant="outline"
                className="w-full"
              >
                Resend Verification Email
              </Button>
              <p id="resend-status" className="text-sm text-green-600 min-h-[1.25rem]"></p>

              {submitError && (
                <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800 p-3 text-sm text-red-800 dark:text-red-300">
                  {submitError}
                </div>
              )}

              <div className="pt-3 border-t border-border flex flex-col gap-2">
                <Button
                  variant="ghost"
                  className="text-sm"
                  onClick={() => setStep("form")}
                >
                  <ArrowLeft className="w-4 h-4 mr-1" /> Back to signup form
                </Button>
                <Link href="/login" className="text-sm text-primary hover:underline">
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

  // ── Confirmed step UI ──
  if (step === "confirmed") {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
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
                Account Created!
              </h1>

              <p className="text-muted-foreground">
                Your account has been verified and your profile has been saved.
                Welcome to yourjodi.com!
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

  // ── Signup form UI ──
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="yourjodi.com" width={40} height={40} className="rounded-full" />
            <span className="font-serif text-2xl font-bold text-foreground">yourjodi.com</span>
          </Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4 text-primary" />
            <span>Your data is secure</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 lg:py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <UserRound className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Create Your Account</h1>
            <p className="text-muted-foreground">
              Sign up with your email. We&apos;ll send a verification link to confirm your account.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-8 border border-border space-y-6">
            {/* Auth fields */}
            <div className="space-y-4 pb-4 border-b border-border">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                Account Credentials
              </h3>

              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => updateFormData("fullName", e.target.value)}
                  placeholder="Ananya Sharma"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  placeholder="name@company.com"
                />
                <p className="text-xs text-muted-foreground">
                  A verification email will be sent to this address.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="password">Password *</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => updateFormData("password", e.target.value)}
                      placeholder="Min 6 characters"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {formData.password && (
                    <div className="space-y-1">
                      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${strength.color}`}
                          style={{ width: `${strength.percent}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Strength: {strength.label}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password *</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={(e) => updateFormData("confirmPassword", e.target.value)}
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
                  {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Passwords do not match
                    </p>
                  )}
                  {formData.confirmPassword && formData.password === formData.confirmPassword && formData.confirmPassword.length >= 6 && (
                    <p className="text-xs text-green-600 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Passwords match
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Profile fields */}
            <div className="space-y-4">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                Profile Details (optional — can be edited later)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    value={formData.age}
                    onChange={(e) => updateFormData("age", e.target.value)}
                    placeholder="e.g. 27"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn URL</Label>
                  <Input
                    id="linkedin"
                    value={formData.linkedin}
                    onChange={(e) => updateFormData("linkedin", e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Looking For</Label>
                  <select
                    value={formData.preferenceCompanion}
                    onChange={(e) => updateFormData("preferenceCompanion", e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option>Friendship</option>
                    <option>Casual Dating</option>
                    <option>Serious Relationship</option>
                    <option>Marriage within 1 year</option>
                    <option>Marriage within 2 years</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Career Goals</Label>
                  <Input
                    value={formData.careerGoals.join(", ")}
                    onChange={(e) =>
                      updateFormData(
                        "careerGoals",
                        e.target.value
                          .split(",")
                          .map((s: string) => s.trim())
                          .filter(Boolean)
                      )
                    }
                    placeholder="Comma separated"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Location</Label>
                  <select
                    value={formData.location}
                    onChange={(e) => updateFormData("location", e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    {techPlaces.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Partner Age Preference</Label>
                  <Input
                    value={formData.partnerAgePref}
                    onChange={(e) => updateFormData("partnerAgePref", e.target.value)}
                    placeholder="e.g. 25-30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Your Height (cm)</Label>
                  <Input
                    value={formData.userHeight}
                    onChange={(e) => updateFormData("userHeight", e.target.value)}
                    placeholder="e.g. 170"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Partner Height Preference (cm)</Label>
                  <Input
                    value={formData.partnerHeight}
                    onChange={(e) => updateFormData("partnerHeight", e.target.value)}
                    placeholder="e.g. 160"
                  />
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                id="agree"
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={(e: any) => updateFormData("agreeTerms", e.target.checked)}
                className="mt-1"
              />
              <label htmlFor="agree" className="text-sm text-muted-foreground">
                I agree to the{" "}
                <Link href="/terms" className="text-primary hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </label>
            </div>

            {/* Captcha */}
            {isCaptchaEnabled && turnstileSiteKey && (
              <div className="rounded-xl border border-border p-4 bg-secondary/30">
                <Label className="text-sm text-muted-foreground mb-3 block">
                  Security check
                </Label>
                <TurnstileWidget siteKey={turnstileSiteKey} onVerify={setCaptchaToken} />
              </div>
            )}

            {/* Error */}
            {submitError && (
              <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800 p-3 text-sm text-red-800 dark:text-red-300 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Submit */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleCompleteSignup}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={isSubmitting || !formData.agreeTerms}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating Account…
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground pt-2 border-t border-border">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span>Secure authentication powered by Supabase</span>
          </div>
        </div>
      </main>
    </div>
  );
}
