"use client";

import { Badge } from "@/components/ui/badge";
import { 
  UserCheck, 
  Shield, 
  MapPin, 
  Calendar, 
  Heart,
  ArrowRight 
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserCheck,
    title: "Sign Up & Verify",
    description: "Create your profile with your LinkedIn, office email, and phone number. We verify every single member to ensure authenticity.",
    highlight: "Background verified"
  },
  {
    number: "02",
    icon: Shield,
    title: "Complete Your Profile",
    description: "Tell us about your career goals, values, and what you're looking for. No superficial bio — just the stuff that matters for a lifetime.",
    highlight: "Career-focused matching"
  },
  {
    number: "03",
    icon: MapPin,
    title: "Smart Proximity Matching",
    description: "We match you with verified professionals in your city, near your office, or within your preferred distance. Real people, real proximity.",
    highlight: "Location-based"
  },
  {
    number: "04",
    icon: Calendar,
    title: "She Chooses First",
    description: "Women review profiles and choose who they'd like to meet. If there's mutual interest, she picks the time and place for a blind date.",
    highlight: "Women-led safety"
  },
  {
    number: "05",
    icon: Heart,
    title: "Meet & Connect",
    description: "No endless texting. Meet in person at a safe, public venue. Focus on real chemistry, not chat fatigue.",
    highlight: "Real connections"
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            How It Works
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Dating, Reimagined for
            <span className="text-primary"> Serious People</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            We've stripped away everything that makes modern dating exhausting. 
            No algorithms designed to keep you swiping. Just verified people ready for commitment.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <div 
                key={step.number}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-16 items-center ${
                  index % 2 === 0 ? '' : 'lg:text-right'
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16 lg:order-2'}`}>
                  <div className={`bg-card rounded-2xl p-8 shadow-sm border border-border ${
                    index % 2 === 0 ? '' : 'lg:text-left'
                  }`}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <span className="text-4xl font-serif font-bold text-primary/20">{step.number}</span>
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {step.description}
                    </p>
                    <Badge variant="outline" className="border-primary/30 text-primary">
                      {step.highlight}
                    </Badge>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-sm" />

                {/* Empty Space for Alternating Layout */}
                <div className={`hidden lg:block ${index % 2 === 0 ? 'lg:order-2' : ''}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
