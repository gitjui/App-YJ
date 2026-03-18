import Link from "next/link";
import { ArrowLeft, MapPin, CupSoda, Landmark } from "lucide-react";

export default function HyderabadPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-accent/10" />
        <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-sm uppercase tracking-widest text-primary mb-3">City Focus</p>
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-foreground mb-4">
                Hyderabad <span className="inline-flex items-center gap-2 text-primary"> <Landmark className="w-10 h-10" /> Charminar vibes</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We are starting in Hyderabad with people who want intentional dating, safer meetups, and real chemistry beyond chats.
              </p>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <CupSoda className="w-5 h-5 text-primary" />
                Let’s meet for bun maska and Irani chai.
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                Hyderabad now • Major cities soon
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-border shadow-xl aspect-[832/474] bg-card">
              <img src="/hyderabad.png" alt="Hyderabad city" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
