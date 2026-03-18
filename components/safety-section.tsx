"use client";

import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Smartphone, 
  Building2, 
  Linkedin, 
  UserCheck,
  Lock,
  Eye,
  BadgeCheck
} from "lucide-react";

const verificationSteps = [
  {
    icon: Smartphone,
    title: "Phone Verification",
    description: "Every member verifies their phone number. We call to confirm you're real.",
  },
  {
    icon: Building2,
    title: "Office Email Check",
    description: "Verify your employment with your official work email address.",
  },
  {
    icon: Linkedin,
    title: "LinkedIn Validation",
    description: "Connect your LinkedIn to verify your professional background.",
  },
  {
    icon: UserCheck,
    title: "Background Review",
    description: "Our team manually reviews every profile for authenticity.",
  },
];

const safetyFeatures = [
  {
    icon: Lock,
    title: "Women Choose First",
    description: "She decides who she meets, when, and where. Full control, always.",
  },
  {
    icon: Eye,
    title: "Profile Privacy",
    description: "Your profile is only visible to verified, serious members.",
  },
  {
    icon: BadgeCheck,
    title: "No Catfishing",
    description: "Multi-layer verification means you meet who you expect to meet.",
  },
];

export function SafetySection() {
  return (
    <section id="safety" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Verification */}
          <div>
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              Verification Process
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6 text-balance">
              Every Profile is
              <span className="text-primary"> Thoroughly Verified</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 text-pretty">
              Unlike other apps where anyone can sign up, we verify every single member. 
              No fake profiles. No catfishing. Just real professionals ready for real commitment.
            </p>

            <div className="space-y-6">
              {verificationSteps.map((step, index) => (
                <div 
                  key={step.title}
                  className="flex gap-4 p-4 rounded-xl bg-secondary/30 border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Safety */}
          <div className="lg:sticky lg:top-24">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              Safety First
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6 text-balance">
              Built for
              <span className="text-primary"> Women's Safety</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 text-pretty">
              We believe dating should feel safe. That's why we've designed every feature 
              with women's safety and comfort as the top priority.
            </p>

            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              {safetyFeatures.map((feature, index) => (
                <div 
                  key={feature.title}
                  className={`p-6 ${index !== safetyFeatures.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                      <feature.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Badge */}
            <div className="mt-8 flex items-center gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
              <Shield className="w-10 h-10 text-primary" />
              <div>
                <div className="font-semibold text-foreground">Zero Tolerance Policy</div>
                <div className="text-sm text-muted-foreground">
                  Harassment or misconduct results in permanent ban
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
