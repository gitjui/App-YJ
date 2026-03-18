import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <div className="max-w-4xl">
          <div className="flex items-center gap-2 text-primary mb-3">
            <FileText className="w-5 h-5" />
            <span className="text-sm uppercase tracking-widest">Terms of Service</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-foreground mb-3">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-10">Effective date: 13 March 2026</p>

          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">1. Eligibility and Intent</h2>
              <p>By using yourjodi.com, you confirm your details are true and you are using the platform for respectful, genuine dating intent. Fake profiles, impersonation, and deceptive behavior are prohibited.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">2. Platform Pain Points We Address</h2>
              <p>This platform is designed to reduce major dating-app pain points such as endless swiping, catfishing, low-intent conversations, and unsafe interactions. We may apply verification, moderation, and trust filters to maintain quality and safety.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">3. User Conduct Rules</h2>
              <p>
                You agree to communicate respectfully and not engage in harassment, abuse, coercion, hate speech, fraud, stalking, doxxing, or solicitation scams. Repeated ghosting after confirmed plans, explicit abuse, or manipulative behavior may trigger warnings, restrictions, or account removal.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">4. Safety and Meeting Responsibility</h2>
              <p>
                For in-person meetings, users remain personally responsible for decisions and safety. We encourage public places, trusted contacts, and cautious behavior. yourjodi.com does not guarantee outcomes, compatibility, or conduct of other users.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">5. Verification and Moderation</h2>
              <p>We may request additional verification, review reports, and moderate or remove content/profiles to maintain platform integrity. We may suspend or terminate accounts that violate these terms or create safety risks.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">6. Matching and Availability</h2>
              <p>
                Match visibility, profile reach, and feature availability may vary by city, user data quality, and operational constraints. We are currently focused on Hyderabad and may expand coverage in stages.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">7. Data and Retention</h2>
              <p>Use of the service is also governed by our Privacy Policy. Information may be retained on our portal for matching, safety review, compliance, and service improvement.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">8. Liability Limits</h2>
              <p>To the maximum extent permitted by law, yourjodi.com is provided on an “as is” basis. We are not liable for indirect, incidental, special, consequential, or punitive damages arising from use of the platform.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-2">9. Contact</h2>
              <p>For terms-related queries, contact us at <a className="text-primary hover:underline" href="tel:+917408202630">+91 7408202630</a>.</p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
