import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <div className="max-w-4xl">
          <div className="flex items-center gap-2 text-primary mb-3">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-sm uppercase tracking-widest">Privacy Policy</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-foreground mb-3">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-10">Effective date: 13 March 2026</p>

          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">1. Information We Collect</h2>
              <p>We collect information you provide during signup and profile creation, including name, contact details, city, work information, relationship preferences, and verification-related details.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">2. Why We Collect It</h2>
              <p>We collect and process your information to create your profile, verify authenticity, improve safety, and match you with suitable profiles based on your goals, location, and compatibility inputs.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">3. Data Retention</h2>
              <p>
                Information will be retained on our portal to match with suitable profiles and to operate, improve, and secure the service. We may keep records for fraud prevention, dispute handling, legal compliance, and safety review purposes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">4. How We Store and Protect Data</h2>
              <p>We use cloud infrastructure and access controls to protect user data. While no system is perfectly secure, we take reasonable technical and organizational measures to reduce unauthorized access, misuse, and loss.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">5. Sharing of Data</h2>
              <p>We do not sell personal data. We may share limited data with service providers (for hosting, communication, verification, and operations) under confidentiality and security obligations, or when legally required.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">6. User Controls</h2>
              <p>You may request profile updates, corrections, or account deletion by contacting us. Certain information may be retained where required for legal or safety reasons.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">7. Contact</h2>
              <p>For privacy-related requests, contact us at <a className="text-primary hover:underline" href="tel:+917408202630">+91 7408202630</a>.</p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
