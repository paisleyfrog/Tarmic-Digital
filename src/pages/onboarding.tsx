import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Check, Building2, Globe, Palette, MessageSquare, CheckCircle } from 'lucide-react';

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const plans = ['Starter — $499/mo', 'Growth — $999/mo', 'Enterprise — $1,999/mo', 'Not sure yet'];

const industries = [
  'E-Commerce', 'SaaS / Tech', 'Real Estate', 'Food & Beverage',
  'Fitness & Wellness', 'Legal', 'Healthcare', 'Finance',
  'Education', 'Creative / Agency', 'Non-Profit', 'Other',
];

const goals = [
  'Launch a brand new website',
  'Redesign an existing site',
  'Improve SEO & search rankings',
  'Increase leads & conversions',
  'Add e-commerce / online store',
  'Ongoing maintenance & support',
];

const timelines = ['ASAP (within 2 weeks)', '1 month', '1–3 months', 'No rush — just exploring'];

const steps = [
  { id: 1, label: 'Your Business', icon: Building2 },
  { id: 2, label: 'Your Goals', icon: Globe },
  { id: 3, label: 'Your Vision', icon: Palette },
  { id: 4, label: 'Confirm', icon: MessageSquare },
];

// ─── Form State ───────────────────────────────────────────────────────────────
interface FormData {
  // Step 1
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  website: string;
  industry: string;
  plan: string;
  // Step 2
  goals: string[];
  timeline: string;
  budget: string;
  // Step 3
  description: string;
  competitors: string;
  designNotes: string;
  referral: string;
}

const initialForm: FormData = {
  firstName: '', lastName: '', email: '', company: '', website: '', industry: '', plan: '',
  goals: [], timeline: '', budget: '',
  description: '', competitors: '', designNotes: '', referral: '',
};

// ─── Step Indicator ───────────────────────────────────────────────────────────
function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-0 mb-12">
      {steps.map((step, i) => {
        const done = current > step.id;
        const active = current === step.id;
        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 ${
                  done
                    ? 'border-transparent text-white'
                    : active
                    ? 'border-[#ff5757] text-[#ff5757] bg-transparent'
                    : 'border-[#2a2a2a] text-[#b4b4b4] bg-transparent'
                }`}
                style={done ? { backgroundColor: '#ff5757' } : {}}
              >
                {done ? <Check size={14} /> : step.id}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block whitespace-nowrap ${
                  active ? 'text-white' : done ? 'text-[#b4b4b4]' : 'text-[#b4b4b4]/50'
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className="h-px w-12 sm:w-20 mx-2 mb-5 transition-all duration-300"
                style={{ backgroundColor: done ? '#ff5757' : '#2a2a2a' }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Input Component ──────────────────────────────────────────────────────────
function Field({
  label, required, children,
}: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4] mb-2">
        {label} {required && <span style={{ color: '#ff5757' }}>*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  'w-full bg-[#0d0d0d] border border-[#2a2a2a] text-white placeholder-[#b4b4b4]/40 text-sm px-4 py-3 outline-none focus:border-[#ff5757] transition-colors duration-200';

// ─── Step 1: Business Info ────────────────────────────────────────────────────
function Step1({ form, setForm }: { form: FormData; setForm: React.Dispatch<React.SetStateAction<FormData>> }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-5">
      <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-5">
        <Field label="First Name" required>
          <input
            className={inputClass}
            placeholder="Alex"
            value={form.firstName}
            onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
          />
        </Field>
        <Field label="Last Name" required>
          <input
            className={inputClass}
            placeholder="Johnson"
            value={form.lastName}
            onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
          />
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="Work Email" required>
          <input
            type="email"
            className={inputClass}
            placeholder="alex@company.com"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="Company Name" required>
          <input
            className={inputClass}
            placeholder="Meridian Retail Co."
            value={form.company}
            onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
          />
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="Current Website (if any)">
          <input
            className={inputClass}
            placeholder="https://yoursite.com"
            value={form.website}
            onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
          />
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="Industry" required>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setForm((f) => ({ ...f, industry: ind }))}
                className={`text-xs font-medium px-3 py-2.5 border text-left transition-all duration-200 ${
                  form.industry === ind
                    ? 'text-white border-[#ff5757]'
                    : 'text-[#b4b4b4] border-[#2a2a2a] hover:border-[#b4b4b4] hover:text-white'
                }`}
                style={form.industry === ind ? { backgroundColor: 'rgba(255,87,87,0.12)' } : {}}
              >
                {ind}
              </button>
            ))}
          </div>
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="Interested Plan">
          <div className="grid sm:grid-cols-2 gap-2 mt-1">
            {plans.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setForm((f) => ({ ...f, plan: p }))}
                className={`text-xs font-medium px-4 py-3 border text-left transition-all duration-200 ${
                  form.plan === p
                    ? 'text-white border-[#ff5757]'
                    : 'text-[#b4b4b4] border-[#2a2a2a] hover:border-[#b4b4b4] hover:text-white'
                }`}
                style={form.plan === p ? { backgroundColor: 'rgba(255,87,87,0.12)' } : {}}
              >
                {p}
              </button>
            ))}
          </div>
        </Field>
      </motion.div>
    </motion.div>
  );
}

// ─── Step 2: Goals ────────────────────────────────────────────────────────────
function Step2({ form, setForm }: { form: FormData; setForm: React.Dispatch<React.SetStateAction<FormData>> }) {
  const toggleGoal = (g: string) => {
    setForm((f) => ({
      ...f,
      goals: f.goals.includes(g) ? f.goals.filter((x) => x !== g) : [...f.goals, g],
    }));
  };

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-6">
      <motion.div variants={fadeUp}>
        <Field label="Primary Goals (select all that apply)" required>
          <div className="grid sm:grid-cols-2 gap-2 mt-1">
            {goals.map((g) => {
              const selected = form.goals.includes(g);
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => toggleGoal(g)}
                  className={`flex items-center gap-3 text-xs font-medium px-4 py-3 border text-left transition-all duration-200 ${
                    selected
                      ? 'text-white border-[#ff5757]'
                      : 'text-[#b4b4b4] border-[#2a2a2a] hover:border-[#b4b4b4] hover:text-white'
                  }`}
                  style={selected ? { backgroundColor: 'rgba(255,87,87,0.12)' } : {}}
                >
                  <span
                    className={`w-4 h-4 border flex-shrink-0 flex items-center justify-center transition-all ${
                      selected ? 'border-transparent' : 'border-[#3a3a3a]'
                    }`}
                    style={selected ? { backgroundColor: '#ff5757' } : {}}
                  >
                    {selected && <Check size={10} color="#fff" />}
                  </span>
                  {g}
                </button>
              );
            })}
          </div>
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="Desired Timeline" required>
          <div className="grid sm:grid-cols-2 gap-2 mt-1">
            {timelines.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setForm((f) => ({ ...f, timeline: t }))}
                className={`text-xs font-medium px-4 py-3 border text-left transition-all duration-200 ${
                  form.timeline === t
                    ? 'text-white border-[#ff5757]'
                    : 'text-[#b4b4b4] border-[#2a2a2a] hover:border-[#b4b4b4] hover:text-white'
                }`}
                style={form.timeline === t ? { backgroundColor: 'rgba(255,87,87,0.12)' } : {}}
              >
                {t}
              </button>
            ))}
          </div>
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="Monthly Budget Range">
          <select
            className={inputClass + ' cursor-pointer'}
            value={form.budget}
            onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
          >
            <option value="" disabled>Select a range...</option>
            <option>Under $500/mo</option>
            <option>$500 – $1,000/mo</option>
            <option>$1,000 – $2,000/mo</option>
            <option>$2,000+/mo</option>
            <option>Flexible / Not sure</option>
          </select>
        </Field>
      </motion.div>
    </motion.div>
  );
}

// ─── Step 3: Vision ───────────────────────────────────────────────────────────
function Step3({ form, setForm }: { form: FormData; setForm: React.Dispatch<React.SetStateAction<FormData>> }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-5">
      <motion.div variants={fadeUp}>
        <Field label="Tell us about your business" required>
          <textarea
            rows={4}
            className={inputClass + ' resize-none'}
            placeholder="What does your business do? Who are your customers? What makes you different?"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="Competitors or sites you admire">
          <textarea
            rows={3}
            className={inputClass + ' resize-none'}
            placeholder="List any competitor URLs or sites whose design/feel you like..."
            value={form.competitors}
            onChange={(e) => setForm((f) => ({ ...f, competitors: e.target.value }))}
          />
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="Design preferences or brand notes">
          <textarea
            rows={3}
            className={inputClass + ' resize-none'}
            placeholder="Colors, tone, style, existing brand guidelines, things to avoid..."
            value={form.designNotes}
            onChange={(e) => setForm((f) => ({ ...f, designNotes: e.target.value }))}
          />
        </Field>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Field label="How did you hear about us?">
          <select
            className={inputClass + ' cursor-pointer'}
            value={form.referral}
            onChange={(e) => setForm((f) => ({ ...f, referral: e.target.value }))}
          >
            <option value="" disabled>Select one...</option>
            <option>Google Search</option>
            <option>Social Media</option>
            <option>Referral from a friend or colleague</option>
            <option>Saw our portfolio / work</option>
            <option>LinkedIn</option>
            <option>Other</option>
          </select>
        </Field>
      </motion.div>
    </motion.div>
  );
}

// ─── Step 4: Confirm ──────────────────────────────────────────────────────────
function Step4({ form }: { form: FormData }) {
  const rows = [
    { label: 'Name', value: `${form.firstName} ${form.lastName}` },
    { label: 'Email', value: form.email },
    { label: 'Company', value: form.company },
    { label: 'Industry', value: form.industry },
    { label: 'Interested Plan', value: form.plan },
    { label: 'Goals', value: form.goals.join(', ') || '—' },
    { label: 'Timeline', value: form.timeline || '—' },
    { label: 'Budget', value: form.budget || '—' },
  ];

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-6">
      <motion.p variants={fadeUp} className="text-sm text-[#b4b4b4]">
        Please review your information before submitting. Our team will reach out within 1 business day.
      </motion.p>

      <motion.div variants={fadeUp} className="border border-[#2a2a2a] divide-y divide-[#2a2a2a]">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex gap-4 px-5 py-3">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4] w-32 flex-shrink-0 pt-0.5">
              {label}
            </span>
            <span className="text-sm text-white">{value || '—'}</span>
          </div>
        ))}
      </motion.div>

      {form.description && (
        <motion.div variants={fadeUp} className="border border-[#2a2a2a] p-5">
          <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4] mb-2">
            About Your Business
          </p>
          <p className="text-sm text-white leading-relaxed">{form.description}</p>
        </motion.div>
      )}

      <motion.div
        variants={fadeUp}
        className="flex items-start gap-3 p-4 border"
        style={{ borderColor: 'rgba(255,87,87,0.3)', backgroundColor: 'rgba(255,87,87,0.06)' }}
      >
        <Check size={16} style={{ color: '#ff5757', flexShrink: 0, marginTop: 2 }} />
        <p className="text-xs text-[#b4b4b4] leading-relaxed">
          By submitting, you agree to be contacted by the Tarmic team regarding your project. No
          commitment required — this is just the start of the conversation.
        </p>
      </motion.div>
    </motion.div>
  );
}

// ─── Success Screen ───────────────────────────────────────────────────────────
function SuccessScreen({ name }: { name: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col items-center text-center py-12"
    >
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center mb-8"
        style={{ backgroundColor: 'rgba(255,87,87,0.12)', border: '2px solid #ff5757' }}
      >
        <CheckCircle size={36} style={{ color: '#ff5757' }} />
      </div>
      <p
        className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
        style={{ color: '#ff5757' }}
      >
        Submission Received
      </p>
      <h2 className="text-3xl font-bold text-white font-heading mb-4">
        Thanks, {name || 'there'}!
      </h2>
      <p className="text-[#b4b4b4] max-w-md leading-relaxed mb-10">
        We've received your onboarding form and will be in touch within 1 business day to discuss
        your project and next steps.
      </p>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        {[
          { step: '01', text: 'Discovery call scheduled' },
          { step: '02', text: 'Proposal & scope delivered' },
          { step: '03', text: 'Kickoff & build begins' },
        ].map(({ step, text }) => (
          <div
            key={step}
            className="flex items-center gap-4 px-5 py-3 border border-[#2a2a2a] bg-[#0d0d0d]"
          >
            <span className="text-xs font-bold font-heading" style={{ color: '#ff5757' }}>
              {step}
            </span>
            <span className="text-sm text-[#b4b4b4]">{text}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-4 mt-10">
        <Link
          to="/"
          className="px-6 py-3 text-sm font-medium text-[#b4b4b4] border border-[#2a2a2a] hover:text-white hover:border-white transition-colors"
        >
          Back to Home
        </Link>
        <Link
          to="/login"
          className="px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#ff5757' }}
        >
          Client Login
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const validate = () => {
    if (step === 1) {
      if (!form.firstName || !form.lastName || !form.email || !form.company || !form.industry) {
        setError('Please fill in all required fields.');
        return false;
      }
    }
    if (step === 2) {
      if (!form.goals.length || !form.timeline) {
        setError('Please select at least one goal and a timeline.');
        return false;
      }
    }
    if (step === 3) {
      if (!form.description) {
        setError('Please tell us a bit about your business.');
        return false;
      }
    }
    setError('');
    return true;
  };

  const next = () => {
    if (!validate()) return;
    setStep((s) => Math.min(s + 1, 4));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const back = () => {
    setError('');
    setStep((s) => Math.max(s - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submit = async () => {
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/onboarding', {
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

  const stepContent: Record<number, React.ReactNode> = {
    1: <Step1 form={form} setForm={setForm} />,
    2: <Step2 form={form} setForm={setForm} />,
    3: <Step3 form={form} setForm={setForm} />,
    4: <Step4 form={form} />,
  };

  const stepTitles: Record<number, { label: string; sub: string }> = {
    1: { label: 'Tell us about your business', sub: 'We need a few basics to get started.' },
    2: { label: 'What are your goals?', sub: 'Help us understand what success looks like for you.' },
    3: { label: 'Share your vision', sub: 'The more detail, the better we can plan.' },
    4: { label: 'Review & submit', sub: 'Everything look right? Hit submit and we\'ll be in touch.' },
  };

  return (
    <>
      <title>Get Started — Tarmic Digital Solutions</title>
      <meta
        name="description"
        content="Start your Tarmic Digital Solutions subscription. Fill out our onboarding form and we'll be in touch within 1 business day."
      />

      <div className="min-h-screen bg-black">
        {/* Top bar */}
        <div className="border-b border-[#2a2a2a] px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-1">
            <span className="text-xl font-bold tracking-tight text-white font-heading">TARMIC</span>
            <span className="text-xl font-bold font-heading" style={{ color: '#ff5757' }}>.</span>
          </Link>
          <Link
            to="/login"
            className="text-xs text-[#b4b4b4] hover:text-white transition-colors"
          >
            Already a client? <span style={{ color: '#ff5757' }}>Sign in</span>
          </Link>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-16">
          {submitted ? (
            <SuccessScreen name={form.firstName} />
          ) : (
            <>
              {/* Header */}
              <motion.div
                key={`header-${step}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mb-10"
              >
                <p
                  className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
                  style={{ color: '#ff5757' }}
                >
                  Step {step} of {steps.length}
                </p>
                <h1 className="text-3xl font-bold text-white font-heading mb-2">
                  {stepTitles[step].label}
                </h1>
                <p className="text-[#b4b4b4]">{stepTitles[step].sub}</p>
              </motion.div>

              {/* Step indicator */}
              <StepIndicator current={step} />

              {/* Form content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  {stepContent[step]}
                </motion.div>
              </AnimatePresence>

              {/* Error */}
              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-5 text-sm px-4 py-3 border"
                  style={{
                    color: '#ff5757',
                    borderColor: '#ff5757',
                    backgroundColor: 'rgba(255,87,87,0.08)',
                  }}
                >
                  {error}
                </motion.p>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-10 pt-8 border-t border-[#2a2a2a]">
                <button
                  onClick={back}
                  disabled={step === 1}
                  className="flex items-center gap-2 text-sm text-[#b4b4b4] hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                {step < 4 ? (
                  <button
                    onClick={next}
                    className="flex items-center gap-2 px-6 py-3 text-white text-sm font-medium tracking-wide transition-all hover:opacity-90"
                    style={{ backgroundColor: '#ff5757' }}
                  >
                    Continue
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    onClick={submit}
                    disabled={submitting}
                    className="flex items-center gap-2 px-8 py-3 text-white text-sm font-medium tracking-wide transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ backgroundColor: '#ff5757' }}
                  >
                    {submitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Application
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
