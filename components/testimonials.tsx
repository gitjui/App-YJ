"use client";

import { Badge } from "@/components/ui/badge";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "I was tired of apps where people weren't serious. On yourjodi.com, I met Rahul within a month. We're getting married next year.",
    name: "Priya K.",
    role: "Senior Software Engineer",
    company: "Microsoft",
    city: "Hyderabad",
    initials: "PK"
  },
  {
    quote: "The verification process gave me confidence. I knew everyone I talked to was real and genuinely looking for a relationship.",
    name: "Aditya M.",
    role: "Product Manager",
    company: "Amazon",
    city: "Bangalore",
    initials: "AM"
  },
  {
    quote: "As a woman, feeling safe is non-negotiable. yourjodi.com's approach of letting me choose first made all the difference.",
    name: "Sneha R.",
    role: "Investment Banker",
    company: "Goldman Sachs",
    city: "Mumbai",
    initials: "SR"
  },
  {
    quote: "No caste filters, no family interference. Just two people getting to know each other like it should be in 2026.",
    name: "Vikram S.",
    role: "Startup Founder",
    company: "YC-backed",
    city: "Delhi",
    initials: "VS"
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            Success Stories
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Real People.
            <span className="text-primary"> Real Connections.</span>
          </h2>
            <p className="text-lg text-muted-foreground text-pretty">
            Join thousands of verified professionals who found their life partner through yourjodi.com.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.name}
              className="bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-serif font-bold text-primary">{testimonial.initials}</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                  <div className="text-xs text-muted-foreground">{testimonial.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
