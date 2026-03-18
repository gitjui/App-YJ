"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Typewriter } from "@/components/ui/typewriter";
import { ArrowRight, Shield, Heart, Briefcase } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Soft background tint */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-0 items-center min-h-[calc(100vh-5rem)]">

          {/* Left Content */}
          <div className="space-y-8 py-16 lg:py-0">
            <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
              <span className="w-2 h-2 bg-primary rounded-full mr-2 inline-block animate-pulse" />
              Made for Modern Indian Professionals
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight">
              <span className="block">Find Your</span>
              <Typewriter
                text={[
                  "True Partner.",
                  "Love.",
                  "Jeevitha Bhagaswamy.",
                  "Vazhkai Thunai.",
                  "Premam.",
                  "Best Friend.",
                  "Life Companion.",
                  "Equal.",
                  "Forever Person.",
                ]}
                speed={80}
                className="text-primary"
                waitTime={2000}
                deleteSpeed={50}
                cursorChar="_"
                cursorClassName="text-primary/60 ml-0.5"
              />
            </h1>

            <p className="text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed text-pretty">
              Built for ambitious Indians who want values, family warmth, and modern compatibility in one place.
              Made for Hyderabad right now, and taking this love story vibe to major cities soon.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-5 h-5 text-primary" />
                <span>100% Verified Profiles</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Briefcase className="w-5 h-5 text-primary" />
                <span>3+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Heart className="w-5 h-5 text-primary" />
                <span>Women-Led Matching</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg group"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto px-8 py-6 text-lg border-border hover:bg-secondary"
                >
                  See How It Works
                </Button>
              </Link>
            </div>

            <div className="pt-4 border-t border-border/70">
              <p className="text-sm lg:text-base text-muted-foreground">
                Hyderabad first. Big city expansion coming soon.
              </p>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="relative w-full rounded-3xl overflow-hidden bg-transparent shadow-xl border border-border/60 aspect-[832/474]">
            <img
              src="/hero-couple.jpg"
              alt="Happy couple"
              className="block w-full h-full object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
