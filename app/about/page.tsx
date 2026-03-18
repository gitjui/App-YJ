import Link from "next/link";
import { ArrowLeft, Heart, Shield, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-primary mb-3">About Us</p>
          <h1 className="text-4xl lg:text-6xl font-serif font-bold text-foreground leading-tight mb-6">
            Built by people who have seen both the wins and fails of online dating.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            We know the exhaustion behind endless swiping, random ghosting, and catfishing. We also know how unsafe dating can feel when there is no trusted space.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-border bg-card p-6">
            <Sparkles className="w-6 h-6 text-primary mb-3" />
            <h2 className="font-semibold text-foreground mb-2">No Swipe Fatigue</h2>
            <p className="text-sm text-muted-foreground">We focus on real introductions, not addictive swiping loops.</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <Shield className="w-6 h-6 text-primary mb-3" />
            <h2 className="font-semibold text-foreground mb-2">Safer by Design</h2>
            <p className="text-sm text-muted-foreground">Verified profiles and intention-first matching make this feel like a safer space.</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <Heart className="w-6 h-6 text-primary mb-3" />
            <h2 className="font-semibold text-foreground mb-2">Physical Dating</h2>
            <p className="text-sm text-muted-foreground">We bring physical dating back — not just for marriage, but for real connection and clarity.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
