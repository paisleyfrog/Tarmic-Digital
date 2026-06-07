import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const categories = ['All', 'E-Commerce', 'SaaS', 'Real Estate', 'Fitness', 'Food & Beverage', 'Legal'];

const projects = [
  {
    id: 'apex-analytics',
    title: 'Apex Analytics Platform',
    client: 'Apex Corp',
    category: 'SaaS',
    tag: 'SaaS Dashboard',
    slot: '/airo-assets/images/pages/work/project-saas',
    description:
      'A full-featured analytics dashboard with real-time data visualization, custom reporting, and team collaboration tools. Built from scratch on a Growth subscription.',
    results: ['340% increase in user engagement', 'Sub-1s load time across all pages', '99.9% uptime since launch'],
    plan: 'Growth',
    year: '2024',
    featured: true,
  },
  {
    id: 'meridian-commerce',
    title: 'Meridian Commerce',
    client: 'Meridian Retail Co.',
    category: 'E-Commerce',
    tag: 'E-Commerce',
    slot: '/airo-assets/images/pages/work/project-ecommerce',
    description:
      'A high-converting e-commerce storefront with custom product filtering, integrated checkout, and a subscription-managed content strategy that drives repeat purchases.',
    results: ['2.8x conversion rate improvement', '60% reduction in cart abandonment', 'Launched in 3 weeks'],
    plan: 'Enterprise',
    year: '2024',
    featured: true,
  },
  {
    id: 'harborview-realty',
    title: 'Harborview Realty',
    client: 'Harborview Properties',
    category: 'Real Estate',
    tag: 'Real Estate',
    slot: '/airo-assets/images/pages/work/project-realestate',
    description:
      'A luxury real estate platform with MLS integration, virtual tour embeds, and a lead capture system that routes inquiries directly to agents.',
    results: ['4x increase in qualified leads', 'Avg. 8 min session duration', 'Mobile-first, 98 Lighthouse score'],
    plan: 'Growth',
    year: '2023',
    featured: false,
  },
  {
    id: 'ironclad-fitness',
    title: 'Ironclad Fitness',
    client: 'Ironclad Gym Group',
    category: 'Fitness',
    tag: 'Fitness & Wellness',
    slot: '/airo-assets/images/pages/work/project-fitness',
    description:
      'A bold, high-energy brand site for a multi-location gym chain. Includes class scheduling, membership sign-up, and a trainer profile system.',
    results: ['220% increase in online memberships', 'Class booking up 3x in 60 days', 'Unified brand across 5 locations'],
    plan: 'Growth',
    year: '2024',
    featured: false,
  },
  {
    id: 'tabla-restaurant',
    title: 'Tabla Restaurant Group',
    client: 'Tabla Hospitality',
    category: 'Food & Beverage',
    tag: 'Food & Beverage',
    slot: '/airo-assets/images/pages/work/project-restaurant',
    description:
      'A reservation-forward restaurant website with OpenTable integration, dynamic menu management, and a private events booking flow.',
    results: ['Online reservations up 180%', 'Private event inquiries tripled', 'Menu updates in under 5 minutes'],
    plan: 'Starter',
    year: '2023',
    featured: false,
  },
  {
    id: 'sterling-law',
    title: 'Sterling & Associates',
    client: 'Sterling Law Group',
    category: 'Legal',
    tag: 'Legal',
    slot: '/airo-assets/images/pages/work/project-law',
    description:
      'A trust-building law firm website with practice area pages, attorney profiles, a secure client intake form, and ADA-compliant accessibility throughout.',
    results: ['Top 3 Google ranking for local terms', '5x increase in contact form submissions', 'Full ADA compliance achieved'],
    plan: 'Growth',
    year: '2023',
    featured: false,
  },
];

const planColors: Record<string, string> = {
  Starter: '#b4b4b4',
  Growth: '#ff5757',
  Enterprise: '#ffffff',
};

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
      transition={{ delay: index * 0.06 }}
      className="group relative flex flex-col bg-[#0d0d0d] border border-[#2a2a2a] overflow-hidden hover:border-[#ff5757] transition-all duration-300"
      whileHover={{ y: -4 }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '220px' }}>
        <img
          src={project.slot}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Category tag */}
        <div className="absolute top-4 left-4">
          <span
            className="text-xs font-semibold tracking-[0.15em] uppercase px-2 py-1"
            style={{ backgroundColor: '#ff5757', color: '#fff' }}
          >
            {project.tag}
          </span>
        </div>

        {/* Plan badge */}
        <div className="absolute top-4 right-4">
          <span
            className="text-xs font-semibold tracking-widest uppercase px-2 py-1 border"
            style={{
              borderColor: planColors[project.plan],
              color: planColors[project.plan],
              backgroundColor: 'rgba(0,0,0,0.7)',
            }}
          >
            {project.plan}
          </span>
        </div>

        {/* Arrow on hover */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div
            className="w-8 h-8 flex items-center justify-center"
            style={{ backgroundColor: '#ff5757' }}
          >
            <ArrowUpRight size={16} color="#fff" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold text-white font-heading leading-tight">{project.title}</h3>
          <span className="text-xs text-[#b4b4b4] flex-shrink-0 mt-1">{project.year}</span>
        </div>
        <p className="text-xs text-[#b4b4b4] mb-4 uppercase tracking-widest">{project.client}</p>
        <p className="text-sm text-[#b4b4b4] leading-relaxed mb-6 flex-1">{project.description}</p>

        {/* Results */}
        <div className="border-t border-[#2a2a2a] pt-4">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: '#ff5757' }}>
            Results
          </p>
          <ul className="flex flex-col gap-1.5">
            {project.results.map((r) => (
              <li key={r} className="flex items-start gap-2 text-xs text-[#b4b4b4]">
                <span className="mt-1 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: '#ff5757' }} />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Featured Project ─────────────────────────────────────────────────────────
function FeaturedProject({ project }: { project: typeof projects[0] }) {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="group grid md:grid-cols-2 gap-0 border border-[#2a2a2a] hover:border-[#ff5757] transition-all duration-300 overflow-hidden"
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ minHeight: '340px' }}>
        <img
          src={project.slot}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60" />
        <div className="absolute top-6 left-6">
          <span
            className="text-xs font-semibold tracking-[0.15em] uppercase px-2 py-1"
            style={{ backgroundColor: '#ff5757', color: '#fff' }}
          >
            Featured
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="bg-[#0d0d0d] p-8 lg:p-12 flex flex-col justify-center">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-2" style={{ color: '#ff5757' }}>
          {project.tag} · {project.year}
        </p>
        <h3 className="text-2xl lg:text-3xl font-bold text-white font-heading mb-2">{project.title}</h3>
        <p className="text-xs text-[#b4b4b4] uppercase tracking-widest mb-4">{project.client}</p>
        <p className="text-sm text-[#b4b4b4] leading-relaxed mb-8">{project.description}</p>

        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: '#ff5757' }}>
            Key Results
          </p>
          <ul className="flex flex-col gap-2">
            {project.results.map((r) => (
              <li key={r} className="flex items-start gap-3 text-sm text-[#b4b4b4]">
                <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#ff5757' }} />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <span
            className="text-xs font-semibold tracking-widest uppercase px-3 py-1.5 border"
            style={{ borderColor: planColors[project.plan], color: planColors[project.plan] }}
          >
            {project.plan} Plan
          </span>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <title>Our Work — Tarmic Digital Solutions</title>
      <meta
        name="description"
        content="Explore Tarmic Digital Solutions' portfolio of custom websites, SaaS platforms, e-commerce stores, and more — all built on subscription."
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-black pt-32 pb-20 overflow-hidden">
        {/* Grid bg */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="work-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#ffffff" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#work-grid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
              style={{ color: '#ff5757' }}
            >
              Selected Work
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-5xl lg:text-7xl font-bold text-white font-heading leading-[1.05] mb-6"
            >
              Built to perform.
              <br />
              <span className="text-[#b4b4b4]">Proven to deliver.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-[#b4b4b4] max-w-xl leading-relaxed">
              Every project in our portfolio is backed by a monthly subscription — meaning we're
              invested in your success long after launch day.
            </motion.p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-12 mt-16 pt-10 border-t border-[#2a2a2a]"
          >
            {[
              { val: '50+', label: 'Projects Delivered' },
              { val: '6', label: 'Industries Served' },
              { val: '98%', label: 'Client Retention Rate' },
              { val: '4.9★', label: 'Average Client Rating' },
            ].map(({ val, label }) => (
              <motion.div key={label} variants={fadeUp}>
                <p className="text-3xl font-bold text-white font-heading">{val}</p>
                <p className="text-sm text-[#b4b4b4] mt-1">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Full-width red divider */}
      <div className="w-full h-px" style={{ backgroundColor: '#ff5757' }} />

      {/* ── FEATURED PROJECTS ────────────────────────────────────────────── */}
      <section className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-8"
            style={{ color: '#ff5757' }}
          >
            Featured Projects
          </motion.p>
          <div className="flex flex-col gap-6">
            {featured.map((project) => (
              <FeaturedProject key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ── ALL PROJECTS ─────────────────────────────────────────────────── */}
      <section className="bg-[#050505] py-20 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section header + filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-xs font-semibold tracking-[0.3em] uppercase"
              style={{ color: '#ff5757' }}
            >
              All Projects
            </motion.p>

            {/* Category filter */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap gap-2"
            >
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  variants={fadeUp}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-medium tracking-wide px-3 py-1.5 border transition-all duration-200 ${
                    activeCategory === cat
                      ? 'text-white border-[#ff5757]'
                      : 'text-[#b4b4b4] border-[#2a2a2a] hover:border-[#b4b4b4] hover:text-white'
                  }`}
                  style={activeCategory === cat ? { backgroundColor: '#ff5757' } : {}}
                >
                  {cat}
                </motion.button>
              ))}
            </motion.div>
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {(activeCategory === 'All' ? projects : filtered).map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[#b4b4b4]">No projects in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="bg-black py-24 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10"
          >
            <div>
              <motion.p
                variants={fadeUp}
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
                style={{ color: '#ff5757' }}
              >
                Your Project, Next
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-4xl lg:text-5xl font-bold text-white font-heading"
              >
                Ready to see your name
                <br />
                <span className="text-[#b4b4b4]">in this portfolio?</span>
              </motion.h2>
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
                to="/"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border text-sm font-medium tracking-wide text-[#b4b4b4] hover:text-white hover:border-white transition-all duration-200"
                style={{ borderColor: '#2a2a2a' }}
              >
                View Plans
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
