import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchor = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location.pathname !== '/') {
        window.location.href = href;
        return;
      }
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md border-b border-[#2a2a2a]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold tracking-tight text-white font-heading">
                TARMIC
              </span>
              <span
                className="text-2xl font-bold tracking-tight font-heading"
                style={{ color: '#ff5757' }}
              >
                .
              </span>
            </div>
            <span className="text-xs text-[#b4b4b4] tracking-[0.2em] uppercase mt-1 hidden sm:block">
              Digital Solutions
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink key={link.label} link={link} onAnchor={handleAnchor} />
            ))}
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium tracking-wide border transition-all duration-200 hover:bg-[#ff5757] hover:border-[#ff5757] hover:text-white"
              style={{ borderColor: '#ff5757', color: '#ff5757' }}
            >
              Client Login
            </Link>
            <Link
              to="/onboarding"
              className="px-4 py-2 text-sm font-medium tracking-wide text-white transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: '#ff5757' }}
            >
              Get Started
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-black border-t border-[#2a2a2a] overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => handleAnchor(link.href)}
                  className="text-[#b4b4b4] hover:text-white text-sm tracking-wide transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-center border transition-colors"
                  style={{ borderColor: '#ff5757', color: '#ff5757' }}
                >
                  Client Login
                </Link>
                <Link
                  to="/onboarding"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-center text-white"
                  style={{ backgroundColor: '#ff5757' }}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({
  link,
  onAnchor,
}: {
  link: { label: string; href: string };
  onAnchor: (href: string) => void;
}) {
  const isAnchor = link.href.startsWith('/#');
  const commonClass =
    'relative text-sm tracking-wide text-[#b4b4b4] hover:text-white transition-colors duration-200 group';

  const underline = (
    <span
      className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-200"
      style={{ backgroundColor: '#ff5757' }}
    />
  );

  if (isAnchor) {
    return (
      <button onClick={() => onAnchor(link.href)} className={commonClass}>
        {link.label}
        {underline}
      </button>
    );
  }
  return (
    <Link to={link.href} className={commonClass}>
      {link.label}
      {underline}
    </Link>
  );
}
