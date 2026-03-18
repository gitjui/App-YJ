import Link from "next/link";
import { ArrowLeft, Phone, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <div className="max-w-2xl rounded-3xl border border-border bg-card p-8 lg:p-12">
          <p className="text-sm uppercase tracking-widest text-primary mb-3">Contact</p>
          <h1 className="text-3xl lg:text-5xl font-serif font-bold text-foreground mb-4">We’re here to help</h1>
          <p className="text-muted-foreground mb-8">
            Reach out to us for support, profile help, or partnership queries.
          </p>

          <div className="flex items-center gap-4 rounded-2xl border border-border bg-background p-5">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
              <a href="mailto:guptejui@gmail.com" className="text-xl font-semibold text-foreground hover:text-primary transition-colors">
                guptejui@gmail.com
              </a>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
            <MessageCircle className="w-4 h-4" />
            Reach out to us 
          </div>
        </div>
      </section>
    </main>
  );
}
