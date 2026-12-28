import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { FormField, inputBaseClass } from '@/components/ui/FormField';
import { servicesData } from '@/data/services';
import { siteConfig } from '@/config/site';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name (at least 2 characters).'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().optional(),
  service: z.string().min(1, 'Please choose a service of interest.'),
  budget: z.string().optional(),
  message: z.string().min(12, 'Please share at least a short summary of your project (12+ characters).'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [mailtoFallback, setMailtoFallback] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: servicesData[0].title,
      budget: 'To be discussed',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitStatus('submitting');

    const subject = encodeURIComponent(`[AUTUMN AI TECH Inquiry] ${data.service} — ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nService: ${data.service}\nBudget: ${data.budget || 'To be discussed'}\n\nMessage:\n${data.message}`
    );
    const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setMailtoFallback(mailtoHref);

    if (siteConfig.formEndpoint) {
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmitStatus('success');
        reset();
      } catch {
        setSubmitStatus('error');
      }
      return;
    }

    // No Formspree endpoint configured yet: confirm capture and offer direct mailto launch
    setSubmitStatus('success');
    reset();
  };

  return (
    <>
      <SEO
        title="Contact Us"
        path="/contact"
        description="Contact AUTUMN AI TECH to discuss custom software development, websites, web & mobile apps, UI/UX design, or technology consulting."
      />

      <PageHero
        eyebrow="CONTACT US"
        title="Let’s Start a"
        highlight="Conversation"
        description="Share your project idea, timeline, or technical question. We will review your message and get back to you promptly."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <GlassCard hoverGlow={false} className="p-6 sm:p-8 bg-white border-bronze-200">
                <h2 className="font-heading text-2xl font-bold text-ink-900 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-sm text-ink-600 mb-6">
                  Fill out the form below and tell us a little about what you want to build.
                </p>

                {submitStatus === 'success' ? (
                  <div className="rounded-2xl border border-bronze-200 bg-bronze-50 p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-[#8C6310] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-ink-900">
                          Message Ready / Received
                        </h3>
                        <p className="mt-1 text-sm text-ink-700 leading-relaxed">
                          Thank you for reaching out to AUTUMN AI TECH.{' '}
                          {siteConfig.formEndpoint
                            ? 'Your inquiry has been submitted successfully.'
                            : 'Click below if you would also like to send this inquiry directly via your email client.'}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                      {!siteConfig.formEndpoint && mailtoFallback && (
                        <Button variant="primary" size="sm" href={mailtoFallback}>
                          Open in Email App
                        </Button>
                      )}
                      <Button
                        variant="secondary"
                        size="sm"
                        type="button"
                        onClick={() => setSubmitStatus('idle')}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    {submitStatus === 'error' && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 p-3.5 text-xs text-rose-700">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>
                          We could not reach the form endpoint right now. Please try again or{' '}
                          <a href={mailtoFallback} className="underline text-ink-900">
                            send directly via email
                          </a>
                          .
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField id="contact-name" label="Full Name" required error={errors.name?.message}>
                        <input
                          id="contact-name"
                          type="text"
                          placeholder="Your name"
                          className={inputBaseClass}
                          {...register('name')}
                        />
                      </FormField>

                      <FormField id="contact-email" label="Email Address" required error={errors.email?.message}>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="you@company.com"
                          className={inputBaseClass}
                          {...register('email')}
                        />
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField id="contact-phone" label="Phone Number (Optional)">
                        <input
                          id="contact-phone"
                          type="tel"
                          placeholder="+1 (000) 000-0000"
                          className={inputBaseClass}
                          {...register('phone')}
                        />
                      </FormField>

                      <FormField id="contact-service" label="Service Needed" required error={errors.service?.message}>
                        <select
                          id="contact-service"
                          className={`${inputBaseClass} bg-white`}
                          {...register('service')}
                        >
                          {servicesData.map((s) => (
                            <option key={s.slug} value={s.title} className="bg-white text-ink-900">
                              {s.title}
                            </option>
                          ))}
                          <option value="General Inquiry" className="bg-white text-ink-900">
                            General Inquiry
                          </option>
                        </select>
                      </FormField>
                    </div>

                    <FormField id="contact-budget" label="Estimated Budget Range (Optional)">
                      <select
                        id="contact-budget"
                        className={`${inputBaseClass} bg-white`}
                        {...register('budget')}
                      >
                        <option value="To be discussed" className="bg-white text-ink-900">
                          To be discussed
                        </option>
                        <option value="Starter / MVP Scope" className="bg-white text-ink-900">
                          Starter / MVP Scope
                        </option>
                        <option value="Growth Web or Mobile Build" className="bg-white text-ink-900">
                          Growth Web or Mobile Build
                        </option>
                        <option value="Full Product & Brand Retainer" className="bg-white text-ink-900">
                          Full Product &amp; Brand Retainer
                        </option>
                      </select>
                    </FormField>

                    <FormField id="contact-message" label="Project Details" required error={errors.message?.message}>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Describe your goals, features, or questions..."
                        className={inputBaseClass}
                        {...register('message')}
                      />
                    </FormField>

                    <Button
                      variant="primary"
                      size="lg"
                      type="submit"
                      disabled={submitStatus === 'submitting'}
                      iconRight={<Send className="h-4 w-4" />}
                    >
                      {submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                )}
              </GlassCard>
            </div>

            {/* Contact Info + Map Placeholder */}
            <div className="lg:col-span-5 space-y-5">
              <GlassCard hoverGlow={false} className="p-6 space-y-5 bg-white border-bronze-200">
                <h2 className="font-heading text-xl font-bold text-ink-900">Contact Information</h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-medium text-ink-900 hover:text-[#8C6310] transition-colors break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                      <p className="text-[11px] text-ink-400 mt-0.5">{siteConfig.contact.emailNote}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">Phone</p>
                      <p className="font-medium text-ink-900">{siteConfig.contact.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">Office Location</p>
                      <p className="font-medium text-ink-900">{siteConfig.contact.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">Business Hours</p>
                      <p className="font-medium text-ink-900">{siteConfig.contact.hours}</p>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Map Placeholder */}
              <GlassCard hoverGlow={false} className="p-6 bg-white border-bronze-200">
                <div className="aspect-[16/10] rounded-2xl border border-dashed border-bronze-200 bg-gradient-to-br from-alabaster-100 via-alabaster-50 to-white flex flex-col items-center justify-center text-center p-6">
                  <MapPin className="h-8 w-8 text-[#FCD34D] mb-2" />
                  <p className="font-heading text-sm font-semibold text-ink-900">
                    Map Embed Placeholder
                  </p>
                  <p className="mt-1 text-xs text-ink-600 max-w-xs">
                    Replace with an embedded Google Map or OpenStreetMap iframe once office coordinates are finalized.
                  </p>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
