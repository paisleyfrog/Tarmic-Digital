import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Eye, EyeOff, ArrowRight, Lock, Mail } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    // Simulate auth — replace with real auth when ready
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);

    // Demo: any credentials navigate to dashboard
    navigate('/dashboard');
  };

  return (
    <>
      <title>Client Login — Tarmic Digital Solutions</title>
      <meta name="description" content="Log in to the Tarmic Digital Solutions client portal to manage your account, pay invoices, and message your team." />

      <div className="min-h-screen bg-black flex">
        {/* Left panel — branding */}
        <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-16 overflow-hidden">
          {/* Grid bg */}
          <div className="absolute inset-0 opacity-5">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="login-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#ffffff" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#login-grid)" />
            </svg>
          </div>

          {/* Red left accent */}
          <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: '#ff5757' }} />

          {/* Logo */}
          <Link to="/" className="relative z-10 flex items-center gap-1">
            <span className="text-2xl font-bold tracking-tight text-white font-heading">TARMIC</span>
            <span className="text-2xl font-bold font-heading" style={{ color: '#ff5757' }}>.</span>
          </Link>

          {/* Center content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-6"
              style={{ color: '#ff5757' }}
            >
              Client Portal
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-4xl lg:text-5xl font-bold text-white font-heading leading-tight mb-6"
            >
              Your project,
              <br />
              <span className="text-[#b4b4b4]">always in reach.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#b4b4b4] leading-relaxed max-w-sm">
              Access your invoices, track project progress, and send messages directly to your
              dedicated team — all in one place.
            </motion.p>

            {/* Feature list */}
            <motion.ul variants={stagger} className="mt-10 flex flex-col gap-4">
              {[
                'Pay invoices securely',
                'Send messages to your team',
                'Track project milestones',
                'Download reports & assets',
              ].map((item) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  className="flex items-center gap-3 text-sm text-[#b4b4b4]"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: '#ff5757' }}
                  />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Bottom */}
          <div className="relative z-10">
            <p className="text-xs text-[#b4b4b4]">
              Not a client yet?{' '}
              <Link to="/onboarding" className="hover:text-white transition-colors" style={{ color: '#ff5757' }}>
                Get started today
              </Link>
            </p>
          </div>
        </div>

        {/* Right panel — form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-20 bg-[#050505]">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="w-full max-w-md"
          >
            {/* Mobile logo */}
            <motion.div variants={fadeUp} className="lg:hidden mb-10">
              <Link to="/" className="flex items-center gap-1">
                <span className="text-2xl font-bold tracking-tight text-white font-heading">TARMIC</span>
                <span className="text-2xl font-bold font-heading" style={{ color: '#ff5757' }}>.</span>
              </Link>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
              style={{ color: '#ff5757' }}
            >
              Welcome Back
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-3xl font-bold text-white font-heading mb-2"
            >
              Sign in to your portal
            </motion.h1>
            <motion.p variants={fadeUp} className="text-sm text-[#b4b4b4] mb-10">
              Don't have an account?{' '}
              <Link to="/onboarding" className="hover:text-white transition-colors" style={{ color: '#ff5757' }}>
                Start onboarding
              </Link>
            </motion.p>

            <motion.form variants={stagger} onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Email */}
              <motion.div variants={fadeUp}>
                <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4] mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b4b4b4]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full bg-[#0d0d0d] border border-[#2a2a2a] text-white placeholder-[#b4b4b4]/50 text-sm pl-11 pr-4 py-3.5 outline-none focus:border-[#ff5757] transition-colors duration-200"
                    autoComplete="email"
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div variants={fadeUp}>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-[#b4b4b4]">
                    Password
                  </label>
                  <button
                    type="button"
                    className="text-xs transition-colors hover:text-white"
                    style={{ color: '#ff5757' }}
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b4b4b4]"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#0d0d0d] border border-[#2a2a2a] text-white placeholder-[#b4b4b4]/50 text-sm pl-11 pr-12 py-3.5 outline-none focus:border-[#ff5757] transition-colors duration-200"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#b4b4b4] hover:text-white transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </motion.div>

              {/* Error */}
              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm px-4 py-3 border"
                  style={{ color: '#ff5757', borderColor: '#ff5757', backgroundColor: 'rgba(255,87,87,0.08)' }}
                >
                  {error}
                </motion.p>
              )}

              {/* Submit */}
              <motion.div variants={fadeUp}>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-4 text-white text-sm font-medium tracking-wide transition-all duration-200 hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                  style={{ backgroundColor: '#ff5757' }}
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </motion.div>
            </motion.form>

            {/* Security note */}
            <motion.p variants={fadeUp} className="mt-8 text-xs text-[#b4b4b4] text-center">
              <Lock size={10} className="inline mr-1" />
              Secured with 256-bit encryption. Your data is always protected.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </>
  );
}
