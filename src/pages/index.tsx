import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, ArrowRight, ChevronRight } from 'lucide-react';

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const services = [
  {
    num: '01',
    title: 'Web Design & Development',
    desc: 'Custom-built websites engineered for performance, conversion, and brand impact. No templates. No shortcuts.',
  },
  {
    num: '02',
    title: 'Ongoing Maintenance',
    desc: 'Your site stays fast, secure, and up-to-date — every month, without you lifting a finger.',
  },
  {
    num: '03',
    title: 'Client Portal Access',
    desc: 'A dedicated dashboard to pay invoices, track progress, and communicate directly with your team.',
  },
  {
    num: '04',
    title: 'SEO & Performance',
    desc: 'Search visibility and Core Web Vitals baked into every build — not bolted on as an afterthought.',
  },
];

const portfolio = [
  {
    slot: '/airo-assets/images/pages/home/portfolio-1',
    title: 'Apex Analytics Platform',
    tag: 'SaaS Dashboard',
    large: true,
  },
  {
    slot: '/airo-assets/images/pages/home/portfolio-2',
    title: 'Meridian Commerce',
    tag: 'E-Commerce',
    large: false,
  },
  {
    slot: '/airo-assets/images/pages/home/portfolio-3',
    title: 'Pulse Mobile App',
    tag: 'Mobile UI',
    large: false,
  },
  {
    slot: '/airo-assets/images/pages/home/portfolio-4',
    title: 'Vanta Brand Identity',
    tag: 'Branding',
    large: false,
  },
];

const plans = [
  {
    name: 'Starter',
    price: '499',
    desc: 'Perfect for small businesses getting their digital foundation right.',
    features: [
      '5-page website',
      'Monthly maintenance',
      'Basic SEO setup',
      'Client portal access',
      'Email support',
    ],
    highlight: false,
  },
  {
    name: 'Growth',
    price: '999',
    desc: 'For businesses ready to scale with a powerful web presence.',
    features: [
      'Up to 15 pages',
      'Priority maintenance',
      'Full SEO & analytics',
      'Client portal + billing',
      'Monthly strategy call',
      'Performance reporting',
    ],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: '1,999',
    desc: 'Custom solutions for complex needs and high-growth teams.',
    features: [
      'Unlimited pages',
      'Dedicated developer',
      'Advanced integrations',
      'Custom portal features',
      'Weekly check-ins',
      'SLA guarantee',
    ],
    highlight: false,
  },
];

// ─── Geometric Hero Graphic ───────────────────────────────────────────────────
function HeroGraphic() {
  return (
    <div className="relative w-full h-full min-h-[420px] flex items-center justify-center">
      {/* Grid background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#b4b4b4" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Browser mockup */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Browser chrome */}
        <div className="rounded-t-lg border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5757]" />
          <div className="w-3 h-3 rounded-full bg-[#b4b4b4]/40" />
          <div className="w-3 h-3 rounded-full bg-[#b4b4b4]/40" />
          <div className="flex-1 mx-4 bg-[#2a2a2a] rounded px-3 py-1">
            <span className="text-xs text-[#b4b4b4]">tarmicdigital.com</span>
          </div>
        </div>
        {/* Browser body */}
        <div className="border-x border-b border-[#2a2a2a] bg-[#111] rounded-b-lg overflow-hidden">
          <img
            src="/airo-assets/images/pages/home/hero"
            alt="Web project preview"
            className="w-full h-52 object-cover opacity-80"
          />
          {/* Code lines overlay */}
          <div className="px-4 py-4 space-y-2">
            {['#ff5757', '#b4b4b4', '#ffffff', '#b4b4b4'].map((color, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className="h-2 rounded-sm"
                  style={{
                    width: `${[70, 50, 85, 40][i]}%`,
                    backgroundColor: color,
                    opacity: 0.3,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Floating stat cards */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="absolute -right-8 top-12 bg-[#1a1a1a] border border-[#2a2a2a] px-4 py-3 rounded"
        >
          <p className="text-xs text-[#b4b4b4]">Avg. Load Time</p>
          <p className="text-lg font-bold text-white font-heading">0.8s</p>
          <p className="text-xs" style={{ color: '#ff5757' }}>
            ↑ 94% faster
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute -left-8 bottom-12 bg-[#1a1a1a] border border-[#2a2a2a] px-4 py-3 rounded"
        >
          <p className="text-xs text-[#b4b4b4]">Client Retention</p>
          <p className="text-lg font-bold text-white font-heading">98%</p>
          <p className="text-xs" style={{ color: '#ff5757' }}>
            ↑ Year over year
          </p>
        </motion.div>
      </motion.div>

      {/* Red accent line */}
      <div
        className="absolute bottom-0 left-0 h-px w-3/4"
        style={{ backgroundColor: '#ff5757' }}
      />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const servicesRef = useRef<HTMLElement>(null);

  return (
    <>
      <title>Tarmic Digital Solutions — Subscription Web Development</title>
      <meta
        name="description"
        content="Full-service web development on a subscription model. Custom sites, ongoing maintenance, SEO, and a client portal — all in one monthly plan."
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center bg-black overflow-hidden pt-20">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#ffffff" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>
        </div>

        {/* Red vertical accent */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1 hidden lg:block"
          style={{ backgroundColor: '#ff5757' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Copy */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              <motion.div variants={fadeUp}>
                <span
                  className="inline-block text-xs font-semibold tracking-[0.3em] uppercase px-3 py-1 border mb-4"
                  style={{ borderColor: '#ff5757', color: '#ff5757' }}
                >
                  Subscription Web Development
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white font-heading"
              >
                Your Digital
                <br />
                Presence,{' '}
                <span style={{ color: '#ff5757' }}>
                  Handled.
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg text-[#b4b4b4] max-w-lg leading-relaxed">
                Tarmic Digital Solutions delivers custom web development, ongoing maintenance, and
                measurable growth — all on a simple monthly subscription. No surprises. No
                freelancer roulette.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 px-6 py-3 border text-white text-sm font-medium tracking-wide transition-all duration-200 hover:border-white group"
                  style={{ borderColor: '#b4b4b4' }}
                >
                  View Our Work
                  <ChevronRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  />
                </Link>
                <Link
                  to="/onboarding"
                  className="inline-flex items-center gap-2 px-6 py-3 text-white text-sm font-medium tracking-wide transition-all duration-200 hover:opacity-90"
                  style={{ backgroundColor: '#ff5757' }}
                >
                  Get Started
                  <ArrowRight size={16} />
                </Link>
              </motion.div>

              {/* Trust bar */}
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-6 pt-4 border-t border-[#2a2a2a] mt-2"
              >
                {[
                  { val: '50+', label: 'Projects Delivered' },
                  { val: '98%', label: 'Client Retention' },
                  { val: '4.9★', label: 'Average Rating' },
                ].map(({ val, label }) => (
                  <div key={label}>
                    <p className="text-xl font-bold text-white font-heading">{val}</p>
                    <p className="text-xs text-[#b4b4b4]">{label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Graphic */}
            <div className="hidden lg:block">
              <HeroGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* Full-width red divider */}
      <div className="w-full h-px" style={{ backgroundColor: '#ff5757' }} />

      {/* ── SERVICES ─────────────────────────────────────────────────────── */}
      <section id="services" ref={servicesRef} className="bg-black py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
              style={{ color: '#ff5757' }}
            >
              What We Do
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-4xl lg:text-5xl font-bold text-white font-heading"
            >
              Everything your site needs.
              <br />
              <span className="text-[#b4b4b4]">Nothing it doesn't.</span>
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-0">
            {services.map((s, i) => (
              <motion.div
                key={s.num}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative border-b border-[#2a2a2a] py-10 px-0 md:px-8 flex gap-8 items-start hover:bg-[#0d0d0d] transition-colors duration-200"
                style={{
                  borderRight: i % 2 === 0 ? '1px solid #2a2a2a' : 'none',
                }}
              >
                {/* Big number */}
                <span
                  className="text-6xl font-bold font-heading leading-none select-none flex-shrink-0 transition-colors duration-200"
                  style={{ color: '#1a1a1a' }}
                >
                  <span className="group-hover:text-[#ff5757] transition-colors duration-300">
                    {s.num}
                  </span>
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2 font-heading">{s.title}</h3>
                  <p className="text-sm text-[#b4b4b4] leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ────────────────────────────────────────────────────── */}
      <section className="bg-[#050505] py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
          >
            <div>
              <motion.p
                variants={fadeUp}
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
                style={{ color: '#ff5757' }}
              >
                Selected Work
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-4xl lg:text-5xl font-bold text-white font-heading"
              >
                Built to perform.
              </motion.h2>
            </div>
            <motion.div variants={fadeUp}>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-sm text-[#b4b4b4] hover:text-white transition-colors group"
              >
                View all projects
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Large card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-sm border border-[#2a2a2a] cursor-pointer"
              style={{ minHeight: '360px' }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <img
                src={portfolio[0].slot}
                alt={portfolio[0].title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div
                className="absolute inset-0 border-2 border-transparent group-hover:border-[#ff5757] transition-all duration-300 rounded-sm"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span
                  className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-2 py-1 mb-3"
                  style={{ backgroundColor: '#ff5757', color: '#fff' }}
                >
                  {portfolio[0].tag}
                </span>
                <h3 className="text-xl font-bold text-white font-heading">{portfolio[0].title}</h3>
              </div>
            </motion.div>

            {/* Smaller cards */}
            {portfolio.slice(1).map((p, i) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: (i + 1) * 0.08 }}
                className="group relative overflow-hidden rounded-sm border border-[#2a2a2a] cursor-pointer"
                style={{ minHeight: '170px' }}
                whileHover={{ y: -4 }}
              >
                <img
                  src={p.slot}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#ff5757] transition-all duration-300 rounded-sm" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span
                    className="inline-block text-xs font-semibold tracking-[0.15em] uppercase px-2 py-0.5 mb-2"
                    style={{ backgroundColor: '#ff5757', color: '#fff' }}
                  >
                    {p.tag}
                  </span>
                  <h3 className="text-sm font-bold text-white font-heading">{p.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width red divider */}
      <div className="w-full h-px" style={{ backgroundColor: '#ff5757' }} />

      {/* ── SUBSCRIPTION PLANS ───────────────────────────────────────────── */}
      <section className="bg-black py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
              style={{ color: '#ff5757' }}
            >
              Pricing
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-4xl lg:text-5xl font-bold text-white font-heading"
            >
              Simple, transparent plans.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#b4b4b4] mt-4 max-w-xl mx-auto">
              No hidden fees. No surprise invoices. Just one monthly subscription that covers
              everything your digital presence needs.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col p-8 border transition-all duration-200 ${
                  plan.highlight
                    ? 'border-[#ff5757] bg-[#0d0d0d]'
                    : 'border-[#2a2a2a] bg-[#0a0a0a] hover:border-[#3a3a3a]'
                }`}
              >
                {plan.highlight && (
                  <div
                    className="absolute -top-px left-0 right-0 h-0.5"
                    style={{ backgroundColor: '#ff5757' }}
                  />
                )}
                {plan.highlight && (
                  <span
                    className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-widest uppercase px-3 py-1"
                    style={{ backgroundColor: '#ff5757', color: '#fff' }}
                  >
                    Most Popular
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white font-heading mb-1">{plan.name}</h3>
                  <p className="text-xs text-[#b4b4b4]">{plan.desc}</p>
                </div>

                <div className="mb-8">
                  <span className="text-5xl font-bold text-white font-heading">${plan.price}</span>
                  <span className="text-[#b4b4b4] text-sm ml-1">/month</span>
                </div>

                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-[#b4b4b4]">
                      <Check size={14} style={{ color: '#ff5757', flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/onboarding"
                  className={`w-full text-center py-3 text-sm font-medium tracking-wide transition-all duration-200 ${
                    plan.highlight
                      ? 'text-white hover:opacity-90'
                      : 'border border-[#2a2a2a] text-[#b4b4b4] hover:border-[#ff5757] hover:text-white'
                  }`}
                  style={plan.highlight ? { backgroundColor: '#ff5757' } : {}}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="bg-[#050505] py-28 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10"
          >
            <div className="max-w-2xl">
              <motion.p
                variants={fadeUp}
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
                style={{ color: '#ff5757' }}
              >
                Ready?
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-4xl lg:text-6xl font-bold text-white font-heading leading-tight"
              >
                Ready to grow your
                <br />
                <span className="text-[#b4b4b4]">digital presence?</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-[#b4b4b4] mt-4 text-lg">
                Let's build something that works — and keeps working.
              </motion.p>
            </div>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <Link
                to="/onboarding"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white text-sm font-medium tracking-wide transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: '#ff5757' }}
              >
                Start Onboarding
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border text-sm font-medium tracking-wide text-[#b4b4b4] hover:text-white hover:border-white transition-all duration-200"
                style={{ borderColor: '#2a2a2a' }}
              >
                Client Login
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
