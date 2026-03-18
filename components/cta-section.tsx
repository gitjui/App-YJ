"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Heart, Briefcase } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold mb-6 text-balance">
            Ready to Find Your Equal?
          </h2>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto text-pretty">
            Join thousands of verified Indian professionals who are done with casual dating. 
            Start your journey to a meaningful relationship with yourjodi.com.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-sm opacity-90">
              <Shield className="w-5 h-5" />
              <span>100% Verified</span>
            </div>
            <div className="flex items-center gap-2 text-sm opacity-90">
              <Briefcase className="w-5 h-5" />
              <span>Career Professionals</span>
            </div>
            <div className="flex items-center gap-2 text-sm opacity-90">
              <Heart className="w-5 h-5" />
              <span>Marriage-Focused</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-background text-foreground hover:bg-background/90 px-8 py-6 text-lg group"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-lg"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
