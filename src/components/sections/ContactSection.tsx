import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Code2,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { AvailabilityBadge } from '@/components/ui/AvailabilityBadge';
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

const quickTopics = [
  ...servicesData.map((s) => ({
    label: s.title,
    hint: s.shortDescription,
  })),
  {
    label: 'Career Development',
    hint: 'Full-time opportunities, 6-month internships, or project collaborations.',
  },
];

const trustPromises = [
  {
    icon: MessageSquare,
    title: 'Direct Builder Access',
    desc: 'Speak directly with the developers building your product.',
  },
  {
    icon: FileText,
    title: 'Clear Written Scope',
    desc: 'Transparent milestones and deliverables before work begins.',
  },
  {
    icon: Code2,
    title: 'Full Code Ownership',
    desc: 'Clean repositories, docs, and assets transferred on handover.',
  },
];

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [activeTopic, setActiveTopic] = useState<string>(servicesData[0].title);
  const [mailtoFallback, setMailtoFallback] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<ContactFormValues | null>(null);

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
      setActiveTopic(selectedService);
      setSubmitStatus('idle');
    }
  }, [selectedService, setValue]);

  const pickTopic = (label: string) => {
    setActiveTopic(label);
    setValue('service', label, { shouldValidate: true });
  };

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitStatus('submitting');

    const subject = encodeURIComponent(`[DOVA TECHNOLOGY Inquiry] ${data.service} — ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nService: ${data.service}\nScope: ${data.budget || 'To be discussed'}\n\nMessage:\n${data.message}`
    );
    setMailtoFallback(`mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`);
    setLastSubmitted(data);

    if (siteConfig.formEndpoint) {
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmitStatus('success');
        reset({ service: data.service, budget: 'To be discussed' });
      } catch {
        setSubmitStatus('error');
      }
      return;
    }

    setSubmitStatus('success');
    reset({ service: data.service, budget: 'To be discussed' });
  };

  const activeHint = quickTopics.find((t) => t.label === activeTopic)?.hint;
  const summaryText = lastSubmitted
    ? `Name: ${lastSubmitted.name}\nEmail: ${lastSubmitted.email}\nService: ${lastSubmitted.service}\nScope: ${lastSubmitted.budget || 'To be discussed'}\nMessage: ${lastSubmitted.message}`
    : '';

  return (
    <section id="contact" className="relative scroll-mt-20 bg-[#F8FAFF] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#5436E8]">
                CONTACT US
              </span>
              <span className="h-px w-8 bg-gradient-to-r from-[#6D4AFF] to-transparent" />
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B1033] leading-[1.15]">
              Let&apos;s Start a <span className="text-gradient-blue">Conversation</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4E5775] leading-relaxed">
              Pick what you are building below and send your note right here — zero redirects.
            </p>
          </div>
          <AvailabilityBadge />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Contact Form + Quick Project Picker */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-7"
          >
            <GlassCard hoverGlow={false} className="p-6 sm:p-8 border-[#DCE2F2]">
              {submitStatus === 'success' && lastSubmitted ? (
                <div className="rounded-2xl border border-[#DDD6FE] bg-[#F3F0FF] p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#6D4AFF] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#0B1033]">
                        Thanks, {lastSubmitted.name}!
                      </h3>
                      <p className="mt-1 text-sm text-[#4E5775] leading-relaxed">
                        Your <strong>{lastSubmitted.service}</strong> inquiry is ready for{' '}
                        {siteConfig.name}.{' '}
                        {siteConfig.formEndpoint
                          ? 'We have received your submission.'
                          : 'You can open it directly in your email app or copy the summary below.'}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-[#DCE2F2] p-3.5 text-xs text-[#4E5775] whitespace-pre-line">
                    {summaryText}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {!siteConfig.formEndpoint && mailtoFallback && (
                      <Button variant="primary" size="sm" href={mailtoFallback}>
                        Open in Email App
                      </Button>
                    )}
                    <CopyEmailButton label="Copy Details" value={summaryText} className="py-2 px-3" />
                    <Button
                      variant="secondary"
                      size="sm"
                      type="button"
                      onClick={() => setSubmitStatus('idle')}
                    >
                      Send Another
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  {/* Interactive Quick Project Picker */}
                  <div className="space-y-2 pb-1">
                    <p className="text-xs font-semibold text-[#0B1033]">
                      What are you looking to build?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {quickTopics.map((t) => (
                        <button
                          key={t.label}
                          type="button"
                          onClick={() => pickTopic(t.label)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                            activeTopic === t.label
                              ? 'bg-[#0B1033] text-white border-[#0B1033]'
                              : 'bg-[#F4F6FD] text-[#4E5775] border-[#DCE2F2] hover:border-[#6D4AFF] hover:text-[#0B1033]'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                    {activeHint && (
                      <p className="text-xs text-[#5B6482]">{activeHint}</p>
                    )}
                  </div>

                  {submitStatus === 'error' && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 p-3.5 text-xs text-rose-700">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>
                        Could not reach the form endpoint right now. Please try again or{' '}
                        <a href={mailtoFallback} className="underline text-[#0B1033]">
                          send directly via email
                        </a>
                        .
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <FormField id="contact-service" label="Service / Topic" required error={errors.service?.message}>
                      <select
                        id="contact-service"
                        className={`${inputBaseClass} bg-white`}
                        {...register('service', {
                          onChange: (e) => setActiveTopic(e.target.value),
                        })}
                      >
                        {servicesData.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Career Development">Career Development</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </FormField>
                  </div>

                  <FormField id="contact-budget" label="Estimated Scope (Optional)">
                    <select id="contact-budget" className={`${inputBaseClass} bg-white`} {...register('budget')}>
                      <option value="To be discussed">To be discussed</option>
                      <option value="Starter / MVP Scope">Starter / MVP Scope</option>
                      <option value="Business Website or App">Business Website or App</option>
                      <option value="Brochure & Brand Assets">Brochure &amp; Brand Assets</option>
                    </select>
                  </FormField>

                  <FormField id="contact-message" label="Project Details" required error={errors.message?.message}>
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

          {/* Contact Info + Honest Trust Promises */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-5 space-y-5"
          >
            <GlassCard hoverGlow={false} className="p-6 space-y-4 border-[#DCE2F2]">
              <h3 className="font-heading text-xl font-bold text-[#0B1033]">Contact Details</h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F0FF] border border-[#DDD6FE] text-[#6D4AFF]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#6A7390]">Email</p>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-medium text-[#0B1033] hover:text-[#6D4AFF] transition-colors break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                      <CopyEmailButton value={siteConfig.contact.email} />
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F0FF] border border-[#DDD6FE] text-[#6D4AFF]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6A7390]">Phone</p>
                    <p className="font-medium text-[#0B1033]">{siteConfig.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F0FF] border border-[#DDD6FE] text-[#6D4AFF]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6A7390]">Office Location</p>
                    <p className="font-medium text-[#0B1033]">{siteConfig.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F0FF] border border-[#DDD6FE] text-[#6D4AFF]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6A7390]">Business Hours</p>
                    <p className="font-medium text-[#0B1033]">{siteConfig.contact.hours} IST</p>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* 3 Honest Trust Promises */}
            <div className="rounded-2xl bg-cta-gradient border border-[#1E2A6B] p-6 text-white shadow-card space-y-4">
              {trustPromises.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6D4AFF]/25 border border-[#7C5CFF]/40 text-[#C4B5FD]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-semibold text-white">{item.title}</h4>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
