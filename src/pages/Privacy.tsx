import { Container } from '@/components/ui/Container';

export default function Privacy() {
  return (
    <section className="section">
      <Container>
        <div className="max-w-2xl mx-auto">
          <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
            Legal
          </span>
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-white mb-8">
            Privacy Policy
          </h1>

          <div className="prose-wartime text-white/70 leading-relaxed space-y-8">
            <p className="text-sm">
              This Privacy Policy explains how Ahladha Productions ("we", "us",
              "our") collects, uses and protects information when you visit our
              website or submit an enquiry.
            </p>

            <h2 className="text-white font-body font-medium text-lg mb-3">1. Information We Collect</h2>
            <p className="text-sm">
              We collect information you provide directly, such as your name,
              phone number, email address, event details, preferred date,
              location, budget and message when you submit an enquiry form. We
              may also collect automatically generated technical data (such as
              IP address and browser type) for security and analytics.
            </p>

            <h2 className="text-white font-body font-medium text-lg mb-3">2. Purpose of Collection</h2>
            <p className="text-sm">
              Your information is used to respond to your enquiry, provide
              quotations, schedule shoots, and communicate about our services.
              We do not sell your personal data to third parties.
            </p>

            <h2 className="text-white font-body font-medium text-lg mb-3">3. Customer Data Handling</h2>
            <p className="text-sm">
              Enquiries are stored in a secure database (Supabase) with access
              restricted to authorised staff. Data is transmitted over HTTPS.
              We retain enquiry records for as long as needed to manage the
              customer relationship and comply with legal obligations.
            </p>

            <h2 className="text-white font-body font-medium text-lg mb-3">4. Data Retention</h2>
            <p className="text-sm">
              We retain personal data only as long as necessary for the
              purposes described in this policy, or as required by law. Enquiry
              records are kept to manage ongoing customer relationships and
              future bookings.
            </p>

            <h2 className="text-white font-body font-medium text-lg mb-3">5. Your Privacy Rights</h2>
            <p className="text-sm">
              You may request access to, correction of, or deletion of your
              personal data by contacting us using the details below. We will
              respond to verified requests within a reasonable timeframe.
            </p>

            <h2 className="text-white font-body font-medium text-lg mb-3">6. Contact Information</h2>
            <p className="text-sm">
              For privacy requests or questions about this policy, contact
              Ahladha Productions at <a href="mailto:enquiries@ahladha.example" className="text-gold hover:underline">enquiries@ahladha.example</a>.
            </p>

            <p className="text-sm mt-8 text-white/50">
              This policy applies to the Ahladha Productions website and its
              enquiry system. Development placeholder content may be present
              until approved business information is supplied.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
