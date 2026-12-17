import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Separator } from '@/components/ui/Separator';

export default function FAQ() {
  const [open, setOpen] = useState<Set<number>>(new Set([0]));

  const toggle = (index: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section className="section">
      <Container>
        <div className="section-head text-center">
          <span className="section-kicker">Frequently Asked Questions</span>
          <h2 className="section-title">Everything You Ask</h2>
          <p className="section-desc">
            Common questions about booking, pricing, packages and delivery. If
            you can't find what you're looking for, get in touch.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((item, index) => (
            <Card
              key={index}
              bordered
              padding="none"
              className="overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-white/5 focus:outline-none"
                aria-expanded={open.has(index)}
                aria-controls={`faq-panel-${index}`}
              >
                <div className="flex-1 text-white font-body font-medium text-lg">
                  {item.question}
                </div>
                {open.has(index) ? (
                  <ChevronUp className="w-5 h-5 text-gold transition-transform" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-white/50 transition-transform" />
                )}
              </button>
              {open.has(index) && (
                <div
                  id={`faq-panel-${index}`}
                  className="border-t border-white/10 px-6 pb-6"
                >
                  <p className="text-white/60 text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>

        <Separator className="my-16" variant="gold" />
        <div className="text-center">
          <p className="text-white/60 text-lg mb-6">
            Still have a question about booking or pricing?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/contact"
              className="px-6 py-3 rounded-full border border-gold text-gold font-medium hover:bg-gold hover:text-ink transition-colors"
            >
              Send an Enquiry
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Card({
  children,
  bordered = true,
  padding = 'md',
  className = '',
}: {
  children: React.ReactNode;
  bordered?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const paddings = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' };
  return (
    <div
      className={[
        'rounded-lg border border-white/10 bg-charcoal/30 transition-colors',
        bordered ? '' : 'border-transparent',
        paddings[padding],
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}

const FAQS = [
  {
    question: 'How do I book a shoot?',
    answer:
      'Start by sending an enquiry through our contact form or WhatsApp. Tell us your event type, preferred date, location and budget. We’ll reply with availability and a personalised quotation. Once you confirm, we’ll lock in the date.',
  },
  {
    question: 'Are the prices shown final?',
    answer:
      'Prices are displayed in Indian Rupees (₹) as starting prices or package prices. The final investment depends on your event, location, duration and deliverables. We’ll confirm the exact amount in your quotation before anything is booked.',
  },
  {
    question: 'Do you offer packages?',
    answer:
      'Yes. Each service has packages with listed inclusions. You can also request a custom quotation if none of the standard packages fit your needs.',
  },
  {
    question: 'How long does a shoot take?',
    answer:
      'It depends on the service. A wedding is full-day coverage; a pre-wedding shoot is typically half a day; corporate and product shoots are scheduled around your requirements. We’ll confirm timing during booking.',
  },
  {
    question: 'Do you travel outside your base city?',
    answer:
      'Yes, we travel across India for weddings, celebrations and commercial assignments. Travel and accommodation are quoted separately based on location.',
  },
  {
    question: 'When will I receive my photos?',
    answer:
      'Delivery timelines vary by package. Edited galleries are typically delivered within 3–6 weeks after the shoot. We’ll confirm the exact timeline in your quotation.',
  },
  {
    question: 'Can I reschedule my booking?',
    answer:
      'Yes. Contact us as early as possible and we’ll move your booking to a new available date. Rescheduling is subject to availability and may affect your quotation.',
  },
  {
    question: 'Is drone coverage available?',
    answer:
      'Yes, drone coverage is offered as a separate service, subject to local permissions and weather conditions on the day of the shoot.',
  },
];

