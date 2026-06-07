import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Mail, Phone, MapPin, Clock, CheckCircle, Send } from 'lucide-react';

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const services = [
  'New Website Build',
  'Website Redesign',
  'E-Commerce Store',
  'SaaS / Web App',
  'SEO & Performance',
  'Ongoing Maintenance',
  'Branding & Design',
  'Not sure yet',
];

const budgets = [
  'Under $500/mo',
  '$500 – $1,000/mo',
  '$1,000 – $2,000/mo',
  '$2,000+/mo',
  'Flexible / Not sure',
];

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'welcome@tarmicdigital.com',
    sub: 'We reply within 1 business day',
    href: 'mailto:welcome@tarmicdigital.com',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon – Fri, 9am – 6pm PT',
    sub: 'Discovery calls available on request',
    href: null,
  },
  {
    icon: MapPin,
    label: 'Based In',
    value: 'United States',
    sub: 'Serving clients worldwide',
    href: null,
  },
];

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

const empty: FormState = {
  name: '', email: '', company: '', service: '', budget: '', message: '',
};

const inputClass =
  'w-full bg-[#0d0d0d] border border-[#2a2a2a] text-white placeholder-[#b4b4b4]/40 text-sm px-4 py-3 outline-none focus:border-[#ff5757] transition-colors duration-200';

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4] mb-2">
        {label}{required && <span style={{ color: '#ff5757' }}> *</span>}
      </label>
      {children}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ContactPage() {
  const [form, setForm] = useState<FormState>(empty);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <title>Contact — Tarmic Digital Solutions</title>
      <meta
        name="description"
        content="Get in touch with Tarmic Digital Solutions. Tell us about your project and we'll respond within 1 business day."
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-black pt-32 pb-20 overflow-hidden">
        {/* Grid bg */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="contact-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#ffffff" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#contact-grid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-2xl">
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
              style={{ color: '#ff5757' }}
            >
              Get In Touch
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-5xl lg:text-6xl font-bold text-white font-heading leading-[1.05] mb-6"
            >
              Let's talk about
              <br />
              <span className="text-[#b4b4b4]">your project.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-[#b4b4b4] leading-relaxed">
              No hard sell, no commitment. Just a conversation about what you're building and
              whether we're the right team to help.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <div className="w-full h-px" style={{ backgroundColor: '#ff5757' }} />

      {/* ── MAIN CONTENT ─────────────────────────────────────────────────── */}
      <section className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_420px] gap-16">

            {/* ── FORM ─────────────────────────────────────────────────── */}
            <div>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-start py-8"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-8"
                    style={{ backgroundColor: 'rgba(255,87,87,0.12)', border: '2px solid #ff5757' }}
                  >
                    <CheckCircle size={28} style={{ color: '#ff5757' }} />
                  </div>
                  <p
                    className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
                    style={{ color: '#ff5757' }}
                  >
                    Message Received
                  </p>
                  <h2 className="text-3xl font-bold text-white font-heading mb-4">
                    Thanks, {form.name.split(' ')[0]}!
                  </h2>
                  <p className="text-[#b4b4b4] leading-relaxed max-w-md mb-10">
                    We've received your message and will get back to you at{' '}
                    <span className="text-white">{form.email}</span> within 1 business day.
                  </p>
                  <div className="flex gap-4">
                    <Link
                      to="/work"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#b4b4b4] border border-[#2a2a2a] hover:text-white hover:border-white transition-colors"
                    >
                      View Our Work
                    </Link>
                    <Link
                      to="/onboarding"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: '#ff5757' }}
                    >
                      Start Onboarding <ArrowRight size={15} />
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  variants={stagger}
                  initial="hidden"
                  animate="visible"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  {/* Name + Email */}
                  <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-5">
                    <Field label="Full Name" required>
                      <input
                        className={inputClass}
                        placeholder="Alex Johnson"
                        value={form.name}
                        onChange={set('name')}
                      />
                    </Field>
                    <Field label="Work Email" required>
                      <input
                        type="email"
                        className={inputClass}
                        placeholder="alex@company.com"
                        value={form.email}
                        onChange={set('email')}
                      />
                    </Field>
                  </motion.div>

                  {/* Company */}
                  <motion.div variants={fadeUp}>
                    <Field label="Company / Project Name">
                      <input
                        className={inputClass}
                        placeholder="Meridian Retail Co."
                        value={form.company}
                        onChange={set('company')}
                      />
                    </Field>
                  </motion.div>

                  {/* Service */}
                  <motion.div variants={fadeUp}>
                    <Field label="What do you need?">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1">
                        {services.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setForm((f) => ({ ...f, service: s }))}
                            className={`text-xs font-medium px-3 py-2.5 border text-left transition-all duration-200 ${
                              form.service === s
                                ? 'text-white border-[#ff5757]'
                                : 'text-[#b4b4b4] border-[#2a2a2a] hover:border-[#b4b4b4] hover:text-white'
                            }`}
                            style={form.service === s ? { backgroundColor: 'rgba(255,87,87,0.12)' } : {}}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </Field>
                  </motion.div>

                  {/* Budget */}
                  <motion.div variants={fadeUp}>
                    <Field label="Monthly Budget">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
                        {budgets.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setForm((f) => ({ ...f, budget: b }))}
                            className={`text-xs font-medium px-3 py-2.5 border text-left transition-all duration-200 ${
                              form.budget === b
                                ? 'text-white border-[#ff5757]'
                                : 'text-[#b4b4b4] border-[#2a2a2a] hover:border-[#b4b4b4] hover:text-white'
                            }`}
                            style={form.budget === b ? { backgroundColor: 'rgba(255,87,87,0.12)' } : {}}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </Field>
                  </motion.div>

                  {/* Message */}
                  <motion.div variants={fadeUp}>
                    <Field label="Tell us about your project" required>
                      <textarea
                        rows={5}
                        className={inputClass + ' resize-none'}
                        placeholder="What are you building? What's the problem you're trying to solve? Any details help..."
                        value={form.message}
                        onChange={set('message')}
                      />
                    </Field>
                  </motion.div>

                  {/* Error */}
                  {error && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm px-4 py-3 border"
                      style={{
                        color: '#ff5757',
                        borderColor: '#ff5757',
                        backgroundColor: 'rgba(255,87,87,0.08)',
                      }}
                    >
                      {error}
                    </motion.p>
                  )}

                  {/* Submit */}
                  <motion.div variants={fadeUp}>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-8 py-4 text-white text-sm font-medium tracking-wide transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ backgroundColor: '#ff5757' }}
                    >
                      {submitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Message
                        </>
                      )}
                    </button>
                    <p className="text-xs text-[#b4b4b4] mt-3">
                      We'll respond within 1 business day. No spam, ever.
                    </p>
                  </motion.div>
                </motion.form>
              )}
            </div>

            {/* ── SIDEBAR ──────────────────────────────────────────────── */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              {/* Contact info cards */}
              {contactInfo.map(({ icon: Icon, label, value, sub, href }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  className="flex gap-4 p-5 border border-[#2a2a2a] bg-[#0d0d0d]"
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(255,87,87,0.12)' }}
                  >
                    <Icon size={18} style={{ color: '#ff5757' }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4] mb-1">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-medium text-white hover:text-[#ff5757] transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-white">{value}</p>
                    )}
                    <p className="text-xs text-[#b4b4b4] mt-0.5">{sub}</p>
                  </div>
                </motion.div>
              ))}

              {/* What to expect */}
              <motion.div
                variants={fadeUp}
                className="p-6 border border-[#2a2a2a] bg-[#0d0d0d]"
              >
                <p
                  className="text-xs font-semibold tracking-[0.2em] uppercase mb-4"
                  style={{ color: '#ff5757' }}
                >
                  What to Expect
                </p>
                <ul className="flex flex-col gap-4">
                  {[
                    { step: '01', text: 'We review your message and research your space' },
                    { step: '02', text: 'You hear back within 1 business day' },
                    { step: '03', text: 'We schedule a free 30-min discovery call' },
                    { step: '04', text: 'Proposal delivered within 48 hrs of the call' },
                  ].map(({ step, text }) => (
                    <li key={step} className="flex items-start gap-3">
                      <span
                        className="text-xs font-bold font-heading flex-shrink-0 mt-0.5"
                        style={{ color: '#ff5757' }}
                      >
                        {step}
                      </span>
                      <span className="text-sm text-[#b4b4b4] leading-relaxed">{text}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Ready to commit CTA */}
              <motion.div
                variants={fadeUp}
                className="p-6 border"
                style={{ borderColor: '#ff5757', backgroundColor: 'rgba(255,87,87,0.06)' }}
              >
                <p className="text-sm font-semibold text-white mb-2">Ready to get started?</p>
                <p className="text-xs text-[#b4b4b4] mb-4 leading-relaxed">
                  Skip the back-and-forth and go straight to our full onboarding form.
                </p>
                <Link
                  to="/onboarding"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:opacity-90 transition-opacity px-4 py-2.5"
                  style={{ backgroundColor: '#ff5757' }}
                >
                  Start Onboarding <ArrowRight size={14} />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
