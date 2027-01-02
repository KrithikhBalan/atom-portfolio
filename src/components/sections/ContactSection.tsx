import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { FormField, inputBaseClass } from '@/components/ui/FormField';
import { servicesData } from '@/data/services';
import { siteConfig } from '@/config/site';
import { fadeUp, defaultViewport } from '@/lib/animations';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name (at least 2 characters).'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().optional(),
  service: z.string().min(1, 'Please choose a service of interest.'),
  budget: z.string().optional(),
  message: z
    .string()
    .min(12, 'Please share at least a short summary of your project (12+ characters).'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactSectionProps {
  selectedService?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [mailtoFallback, setMailtoFallback] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: servicesData[0].title,
      budget: 'To be discussed',
    },
  });

  useEffect(() => {
    if (selectedService) {
      setValue('service', selectedService);
      setSubmitStatus('idle');
    }
  }, [selectedService, setValue]);

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitStatus('submitting');

    const subject = encodeURIComponent(`[ATOM AI TECH Inquiry] ${data.service} — ${data.name}`);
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

    setSubmitStatus('success');
    reset();
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-alabaster-100 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="max-w-2xl mb-10"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6310]">
              CONTACT US
            </span>
            <span className="h-px w-8 bg-gradient-to-r from-[#B5841F] to-transparent" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-900 leading-[1.15]">
            Let&apos;s Start a{' '}
            <span className="text-gradient-blue">Conversation</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-600 leading-relaxed">
            Share your website, web app, mobile app, brochure, or internship inquiry right here —
            no page redirects needed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Contact Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-7"
          >
            <GlassCard hoverGlow={false} className="p-6 sm:p-8 border-bronze-200">
              {submitStatus === 'success' ? (
                <div className="rounded-2xl border border-bronze-200 bg-bronze-50 p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#8C6310] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-ink-900">
                        Message Ready / Received
                      </h3>
                      <p className="mt-1 text-sm text-ink-700 leading-relaxed">
                        Thank you for reaching out to ATOM AI TECH.{' '}
                        {siteConfig.formEndpoint
                          ? 'Your inquiry has been submitted successfully.'
                          : 'Click below if you would also like to send this inquiry directly via your email app.'}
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
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      id="contact-name"
                      label="Full Name"
                      required
                      error={errors.name?.message}
                    >
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Your name"
                        className={inputBaseClass}
                        {...register('name')}
                      />
                    </FormField>

                    <FormField
                      id="contact-email"
                      label="Email Address"
                      required
                      error={errors.email?.message}
                    >
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@company.com"
                        className={inputBaseClass}
                        {...register('email')}
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField id="contact-phone" label="Phone Number (Optional)">
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+91 00000 00000"
                        className={inputBaseClass}
                        {...register('phone')}
                      />
                    </FormField>

                    <FormField
                      id="contact-service"
                      label="Service / Topic"
                      required
                      error={errors.service?.message}
                    >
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
                        <option
                          value="6-Month Internship Program"
                          className="bg-white text-ink-900"
                        >
                          6-Month Internship Program
                        </option>
                        <option value="General Inquiry" className="bg-white text-ink-900">
                          General Inquiry
                        </option>
                      </select>
                    </FormField>
                  </div>

                  <FormField id="contact-budget" label="Estimated Scope (Optional)">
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
                      <option value="Business Website or App" className="bg-white text-ink-900">
                        Business Website or App
                      </option>
                      <option value="Brochure & Brand Assets" className="bg-white text-ink-900">
                        Brochure &amp; Brand Assets
                      </option>
                    </select>
                  </FormField>

                  <FormField
                    id="contact-message"
                    label="Project Details"
                    required
                    error={errors.message?.message}
                  >
                    <textarea
                      id="contact-message"
                      rows={4}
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
          </motion.div>

          {/* Contact Info + Dark Assurance Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-5 space-y-5"
          >
            <GlassCard hoverGlow={false} className="p-6 space-y-4 border-bronze-200">
              <h3 className="font-heading text-xl font-bold text-ink-900">Contact Details</h3>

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
                    <p className="text-[11px] text-ink-400 mt-0.5">
                      {siteConfig.contact.emailNote}
                    </p>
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

            <div className="rounded-2xl bg-cta-gradient border border-obsidian-700 p-6 text-white shadow-card">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D9A438]/15 border border-[#D9A438]/35 text-[#F0C665]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-semibold text-white">
                    Direct, No-Pressure Discussion
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#D6D0C4] leading-relaxed">
                    You speak directly with the builders behind ATOM AI TECH — clear scope,
                    honest timelines, and zero unnecessary sales layers.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
