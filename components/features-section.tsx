"use client";

import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Building2, 
  Target, 
  Users, 
  Clock,
  Sparkles
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Proximity Matching",
    description: "Match with verified professionals in your city or nearby areas. No long-distance complications.",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: Building2,
    title: "Office Area Matching",
    description: "Find someone who works near you. Perfect for quick coffee meetups and real-life compatibility.",
    color: "bg-accent/20 text-accent"
  },
  {
    icon: Target,
    title: "Career Goal Alignment",
    description: "Match based on career ambitions, not just hobbies. Find someone who gets your drive.",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: Users,
    title: "No Caste or Color Filters",
    description: "We've removed all discriminatory filters. Match based on compatibility, values, and goals.",
    color: "bg-accent/20 text-accent"
  },
  {
    icon: Clock,
    title: "No Endless Swiping",
    description: "Limited daily matches mean quality over quantity. Every match is intentional.",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: Sparkles,
    title: "Blind Date Setup",
    description: "Once matched, we facilitate a real meeting. No months of texting — meet and feel the chemistry.",
    color: "bg-accent/20 text-accent"
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            Why yourjodi.com
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Not Your Parents'
            <span className="text-primary"> Matrimony Site</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            You sign up for yourself. You choose for yourself. 
            No family profiles, no brokers, no pressure. Just modern dating for modern Indians.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => (
            <div 
              key={feature.title}
              className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison */}
        <div className="mt-20 bg-card rounded-3xl p-8 lg:p-12 border border-border">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-serif font-bold text-foreground mb-4 text-balance">
                  How is yourjodi.com different from Shaadi.com?
                </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Traditional matrimony sites are designed for families to find matches. 
                yourjodi.com is designed for <strong className="text-foreground">you</strong> to find your equal.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                <div className="text-2xl">X</div>
                <div>
                  <div className="font-medium text-foreground line-through">Family creates your profile</div>
                  <div className="text-sm text-primary">You create your own profile</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                <div className="text-2xl">X</div>
                <div>
                  <div className="font-medium text-foreground line-through">Caste & religion filters</div>
                  <div className="text-sm text-primary">No discriminatory filters</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                <div className="text-2xl">X</div>
                <div>
                  <div className="font-medium text-foreground line-through">Endless browsing</div>
                  <div className="text-sm text-primary">Curated, quality matches</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
