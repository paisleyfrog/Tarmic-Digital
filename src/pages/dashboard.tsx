import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  CreditCard,
  MessageSquare,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  ChevronRight,
  Send,
  Download,
  LogOut,
  LayoutDashboard,
  Bell,
} from 'lucide-react';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const client = {
  name: 'Alex Johnson',
  company: 'Meridian Retail Co.',
  plan: 'Growth',
  since: 'March 2024',
  avatar: 'AJ',
};

const invoices = [
  { id: 'INV-2026-04', amount: '999.00', date: 'Apr 1, 2026', status: 'due', dueDate: 'Apr 30, 2026' },
  { id: 'INV-2026-03', amount: '999.00', date: 'Mar 1, 2026', status: 'paid', dueDate: 'Mar 31, 2026' },
  { id: 'INV-2026-02', amount: '999.00', date: 'Feb 1, 2026', status: 'paid', dueDate: 'Feb 28, 2026' },
  { id: 'INV-2026-01', amount: '999.00', date: 'Jan 1, 2026', status: 'paid', dueDate: 'Jan 31, 2026' },
];

const messages = [
  {
    id: 1,
    from: 'Tarmic Team',
    text: 'Your April maintenance update is complete. We patched 3 plugins and improved your Core Web Vitals score to 98.',
    time: 'Apr 18, 2026',
    fromClient: false,
  },
  {
    id: 2,
    from: 'Alex Johnson',
    text: 'Great! Can we also look at adding a new landing page for our summer sale campaign?',
    time: 'Apr 19, 2026',
    fromClient: true,
  },
  {
    id: 3,
    from: 'Tarmic Team',
    text: "Absolutely — we'll scope that out and have a proposal to you by end of week. Should fit within your Growth plan.",
    time: 'Apr 19, 2026',
    fromClient: false,
  },
];

const milestones = [
  { label: 'Initial Discovery & Scoping', done: true },
  { label: 'Design Mockups Approved', done: true },
  { label: 'Development Complete', done: true },
  { label: 'Site Launch', done: true },
  { label: 'Monthly Maintenance — April', done: false },
  { label: 'SEO Audit & Optimization', done: false },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  if (status === 'paid') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-green-500/10 text-green-400 border border-green-500/20">
        <CheckCircle size={11} /> Paid
      </span>
    );
  }
  if (status === 'due') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 border" style={{ backgroundColor: 'rgba(255,87,87,0.1)', color: '#ff5757', borderColor: 'rgba(255,87,87,0.3)' }}>
        <AlertCircle size={11} /> Due
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-[#2a2a2a] text-[#b4b4b4] border border-[#3a3a3a]">
      <Clock size={11} /> Pending
    </span>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({
  active,
  setActive,
}: {
  active: string;
  setActive: (s: string) => void;
}) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'milestones', label: 'Milestones', icon: FileText },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-[#0a0a0a] border-r border-[#2a2a2a] flex flex-col min-h-screen">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-[#2a2a2a]">
        <Link to="/" className="flex items-center gap-1">
          <span className="text-xl font-bold tracking-tight text-white font-heading">TARMIC</span>
          <span className="text-xl font-bold font-heading" style={{ color: '#ff5757' }}>.</span>
        </Link>
        <p className="text-xs text-[#b4b4b4] mt-1 tracking-widest uppercase">Client Portal</p>
      </div>

      {/* Client info */}
      <div className="px-6 py-5 border-b border-[#2a2a2a]">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ backgroundColor: '#ff5757' }}
          >
            {client.avatar}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{client.name}</p>
            <p className="text-xs text-[#b4b4b4] truncate">{client.company}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span
            className="text-xs font-semibold tracking-widest uppercase px-2 py-0.5 border"
            style={{ borderColor: '#ff5757', color: '#ff5757' }}
          >
            {client.plan}
          </span>
          <span className="text-xs text-[#b4b4b4]">since {client.since}</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all duration-200 text-left ${
              active === id
                ? 'text-white'
                : 'text-[#b4b4b4] hover:text-white hover:bg-[#1a1a1a]'
            }`}
            style={active === id ? { backgroundColor: 'rgba(255,87,87,0.12)', color: '#ff5757' } : {}}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-[#2a2a2a]">
        <Link
          to="/login"
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-[#b4b4b4] hover:text-white transition-colors"
        >
          <LogOut size={16} />
          Sign Out
        </Link>
      </div>
    </aside>
  );
}

// ─── Overview Panel ───────────────────────────────────────────────────────────
function OverviewPanel({ setActive }: { setActive: (s: string) => void }) {
  const dueInvoice = invoices.find((i) => i.status === 'due');

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-1" style={{ color: '#ff5757' }}>
          Dashboard
        </p>
        <h2 className="text-2xl font-bold text-white font-heading">
          Welcome back, {client.name.split(' ')[0]}.
        </h2>
      </div>

      {/* Stat cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Current Plan', value: client.plan, sub: `Since ${client.since}` },
          { label: 'Amount Due', value: dueInvoice ? `$${dueInvoice.amount}` : '$0.00', sub: dueInvoice ? `Due ${dueInvoice.dueDate}` : 'All paid up!' },
          { label: 'Open Messages', value: '1', sub: 'From Tarmic Team' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="bg-[#0d0d0d] border border-[#2a2a2a] p-5">
            <p className="text-xs text-[#b4b4b4] uppercase tracking-widest mb-2">{label}</p>
            <p className="text-2xl font-bold text-white font-heading">{value}</p>
            <p className="text-xs text-[#b4b4b4] mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Due invoice alert */}
      {dueInvoice && (
        <div
          className="flex items-center justify-between p-4 border"
          style={{ borderColor: 'rgba(255,87,87,0.4)', backgroundColor: 'rgba(255,87,87,0.06)' }}
        >
          <div className="flex items-center gap-3">
            <AlertCircle size={18} style={{ color: '#ff5757' }} />
            <div>
              <p className="text-sm font-semibold text-white">Invoice {dueInvoice.id} is due</p>
              <p className="text-xs text-[#b4b4b4]">Due {dueInvoice.dueDate} · ${dueInvoice.amount}</p>
            </div>
          </div>
          <button
            onClick={() => setActive('billing')}
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#ff5757' }}
          >
            Pay Now <ChevronRight size={14} />
          </button>
        </div>
      )}

      {/* Recent activity */}
      <div className="bg-[#0d0d0d] border border-[#2a2a2a] p-6">
        <h3 className="text-sm font-semibold text-white mb-4">Recent Activity</h3>
        <ul className="flex flex-col gap-4">
          {[
            { icon: CheckCircle, text: 'April maintenance update completed', time: 'Apr 18', color: '#22c55e' },
            { icon: MessageSquare, text: 'New message from Tarmic Team', time: 'Apr 18', color: '#ff5757' },
            { icon: FileText, text: 'Invoice INV-2026-04 issued', time: 'Apr 1', color: '#b4b4b4' },
            { icon: CheckCircle, text: 'Invoice INV-2026-03 paid', time: 'Mar 31', color: '#22c55e' },
          ].map(({ icon: Icon, text, time, color }, i) => (
            <li key={i} className="flex items-start gap-3">
              <Icon size={15} style={{ color, flexShrink: 0, marginTop: 2 }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#b4b4b4]">{text}</p>
              </div>
              <span className="text-xs text-[#b4b4b4] flex-shrink-0">{time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ─── Billing Panel ────────────────────────────────────────────────────────────
function BillingPanel() {
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  const handlePay = async () => {
    setPaying(true);
    await new Promise((r) => setTimeout(r, 1500));
    setPaying(false);
    setPaid(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-1" style={{ color: '#ff5757' }}>
          Billing
        </p>
        <h2 className="text-2xl font-bold text-white font-heading">Invoices & Payments</h2>
      </div>

      {/* Pay now card */}
      {!paid ? (
        <div className="bg-[#0d0d0d] border border-[#2a2a2a] p-6">
          <h3 className="text-sm font-semibold text-white mb-5">Pay Current Invoice</h3>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between py-3 border-b border-[#2a2a2a]">
              <span className="text-sm text-[#b4b4b4]">Invoice</span>
              <span className="text-sm text-white font-medium">INV-2026-04</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-[#2a2a2a]">
              <span className="text-sm text-[#b4b4b4]">Plan</span>
              <span className="text-sm text-white font-medium">Growth — Monthly</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-[#2a2a2a]">
              <span className="text-sm text-[#b4b4b4]">Due Date</span>
              <span className="text-sm text-white font-medium">April 30, 2026</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm font-semibold text-white">Total Due</span>
              <span className="text-2xl font-bold text-white font-heading">$999.00</span>
            </div>

            {/* Card input (UI only) */}
            <div className="mt-2 flex flex-col gap-3">
              <div>
                <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4] mb-2">
                  Card Number
                </label>
                <div className="relative">
                  <CreditCard size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b4b4b4]" />
                  <input
                    type="text"
                    placeholder="4242 4242 4242 4242"
                    className="w-full bg-[#111] border border-[#2a2a2a] text-white placeholder-[#b4b4b4]/40 text-sm pl-11 pr-4 py-3 outline-none focus:border-[#ff5757] transition-colors"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4] mb-2">
                    Expiry
                  </label>
                  <input
                    type="text"
                    placeholder="MM / YY"
                    className="w-full bg-[#111] border border-[#2a2a2a] text-white placeholder-[#b4b4b4]/40 text-sm px-4 py-3 outline-none focus:border-[#ff5757] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4] mb-2">
                    CVC
                  </label>
                  <input
                    type="text"
                    placeholder="•••"
                    className="w-full bg-[#111] border border-[#2a2a2a] text-white placeholder-[#b4b4b4]/40 text-sm px-4 py-3 outline-none focus:border-[#ff5757] transition-colors"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handlePay}
              disabled={paying}
              className="mt-2 w-full flex items-center justify-center gap-2 py-4 text-white text-sm font-medium tracking-wide transition-all hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: '#ff5757' }}
            >
              {paying ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard size={16} />
                  Pay $999.00
                </>
              )}
            </button>
            <p className="text-xs text-[#b4b4b4] text-center">
              <span className="mr-1">🔒</span>Payments are secured with 256-bit SSL encryption.
            </p>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#0d0d0d] border border-green-500/30 p-8 text-center"
        >
          <CheckCircle size={40} className="mx-auto mb-4 text-green-400" />
          <h3 className="text-lg font-bold text-white font-heading mb-2">Payment Successful!</h3>
          <p className="text-sm text-[#b4b4b4]">Invoice INV-2026-04 has been paid. A receipt has been sent to your email.</p>
        </motion.div>
      )}

      {/* Invoice history */}
      <div className="bg-[#0d0d0d] border border-[#2a2a2a] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#2a2a2a]">
          <h3 className="text-sm font-semibold text-white">Invoice History</h3>
        </div>
        <div className="divide-y divide-[#2a2a2a]">
          {invoices.map((inv) => (
            <div key={inv.id} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-sm font-medium text-white">{inv.id}</p>
                <p className="text-xs text-[#b4b4b4]">{inv.date}</p>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge status={paid && inv.id === 'INV-2026-04' ? 'paid' : inv.status} />
                <span className="text-sm font-semibold text-white">${inv.amount}</span>
                <button className="text-[#b4b4b4] hover:text-white transition-colors" aria-label="Download invoice">
                  <Download size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Messages Panel ───────────────────────────────────────────────────────────
function MessagesPanel() {
  const [msgs, setMsgs] = useState(messages);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!draft.trim()) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 800));
    setMsgs((prev) => [
      ...prev,
      {
        id: Date.now(),
        from: client.name,
        text: draft.trim(),
        time: 'Just now',
        fromClient: true,
      },
    ]);
    setDraft('');
    setSending(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-1" style={{ color: '#ff5757' }}>
          Messages
        </p>
        <h2 className="text-2xl font-bold text-white font-heading">Team Communication</h2>
      </div>

      <div className="bg-[#0d0d0d] border border-[#2a2a2a] flex flex-col" style={{ minHeight: '480px' }}>
        {/* Thread header */}
        <div className="px-6 py-4 border-b border-[#2a2a2a] flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ backgroundColor: '#ff5757' }}
          >
            TD
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Tarmic Team</p>
            <p className="text-xs text-green-400">● Online</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 px-6 py-6 flex flex-col gap-5 overflow-y-auto">
          {msgs.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col gap-1 max-w-[75%] ${msg.fromClient ? 'self-end items-end' : 'self-start items-start'}`}
            >
              <p className="text-xs text-[#b4b4b4]">{msg.from} · {msg.time}</p>
              <div
                className={`px-4 py-3 text-sm leading-relaxed ${
                  msg.fromClient
                    ? 'text-white'
                    : 'bg-[#1a1a1a] border border-[#2a2a2a] text-[#b4b4b4]'
                }`}
                style={msg.fromClient ? { backgroundColor: '#ff5757' } : {}}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Compose */}
        <div className="px-6 py-4 border-t border-[#2a2a2a] flex gap-3">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type a message... (Enter to send)"
            rows={2}
            className="flex-1 bg-[#111] border border-[#2a2a2a] text-white placeholder-[#b4b4b4]/50 text-sm px-4 py-3 outline-none focus:border-[#ff5757] transition-colors resize-none"
          />
          <button
            onClick={handleSend}
            disabled={sending || !draft.trim()}
            className="flex items-center justify-center w-12 text-white transition-all hover:opacity-90 disabled:opacity-40 flex-shrink-0"
            style={{ backgroundColor: '#ff5757' }}
            aria-label="Send message"
          >
            {sending ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Send size={16} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Milestones Panel ─────────────────────────────────────────────────────────
function MilestonesPanel() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-1" style={{ color: '#ff5757' }}>
          Project
        </p>
        <h2 className="text-2xl font-bold text-white font-heading">Milestones & Progress</h2>
      </div>

      <div className="bg-[#0d0d0d] border border-[#2a2a2a] p-6">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-white">Overall Progress</p>
            <p className="text-sm font-bold font-heading" style={{ color: '#ff5757' }}>
              {Math.round((milestones.filter((m) => m.done).length / milestones.length) * 100)}%
            </p>
          </div>
          <div className="w-full h-1.5 bg-[#2a2a2a] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${(milestones.filter((m) => m.done).length / milestones.length) * 100}%`,
                backgroundColor: '#ff5757',
              }}
            />
          </div>
          <p className="text-xs text-[#b4b4b4] mt-2">
            {milestones.filter((m) => m.done).length} of {milestones.length} milestones complete
          </p>
        </div>

        {/* Milestone list */}
        <ul className="flex flex-col gap-0">
          {milestones.map((m, i) => (
            <li key={i} className="flex items-start gap-4 py-4 border-b border-[#2a2a2a] last:border-0">
              <div className="flex flex-col items-center flex-shrink-0 mt-0.5">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center border-2 ${
                    m.done ? 'border-transparent' : 'border-[#3a3a3a] bg-transparent'
                  }`}
                  style={m.done ? { backgroundColor: '#ff5757' } : {}}
                >
                  {m.done && <CheckCircle size={12} color="#fff" />}
                </div>
                {i < milestones.length - 1 && (
                  <div
                    className="w-px flex-1 mt-1"
                    style={{ height: '24px', backgroundColor: m.done ? '#ff5757' : '#2a2a2a' }}
                  />
                )}
              </div>
              <div className="flex-1 pb-2">
                <p className={`text-sm font-medium ${m.done ? 'text-white' : 'text-[#b4b4b4]'}`}>
                  {m.label}
                </p>
                <p className="text-xs text-[#b4b4b4] mt-0.5">
                  {m.done ? 'Completed' : 'In progress'}
                </p>
              </div>
              {m.done && (
                <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: '#22c55e' }} />
              )}
              {!m.done && (
                <Clock size={16} className="flex-shrink-0 mt-0.5 text-[#b4b4b4]" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [active, setActive] = useState('overview');

  const panels: Record<string, React.ReactNode> = {
    overview: <OverviewPanel setActive={setActive} />,
    billing: <BillingPanel />,
    messages: <MessagesPanel />,
    milestones: <MilestonesPanel />,
  };

  return (
    <>
      <title>Client Dashboard — Tarmic Digital Solutions</title>
      <meta name="description" content="Manage your Tarmic Digital Solutions account — pay invoices, send messages, and track project milestones." />

      <div className="flex min-h-screen bg-black">
        {/* Sidebar — desktop */}
        <div className="hidden md:block">
          <Sidebar active={active} setActive={setActive} />
        </div>

        {/* Main content */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Top bar */}
          <div className="sticky top-0 z-10 bg-[#050505] border-b border-[#2a2a2a] px-6 py-4 flex items-center justify-between">
            {/* Mobile nav tabs */}
            <div className="flex md:hidden gap-1 overflow-x-auto">
              {['overview', 'billing', 'messages', 'milestones'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActive(tab)}
                  className={`px-3 py-1.5 text-xs font-medium capitalize whitespace-nowrap transition-all ${
                    active === tab ? 'text-white' : 'text-[#b4b4b4]'
                  }`}
                  style={active === tab ? { backgroundColor: '#ff5757' } : {}}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="hidden md:block">
              <p className="text-sm text-[#b4b4b4] capitalize">
                <span className="text-white font-medium">{active}</span>
              </p>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <button className="text-[#b4b4b4] hover:text-white transition-colors relative" aria-label="Notifications">
                <Bell size={18} />
                <span
                  className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#ff5757' }}
                />
              </button>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ backgroundColor: '#ff5757' }}
              >
                {client.avatar}
              </div>
            </div>
          </div>

          {/* Panel */}
          <div className="flex-1 p-6 lg:p-10 max-w-4xl w-full">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {panels[active]}
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
}
