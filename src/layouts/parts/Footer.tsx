import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Instagram, Github } from 'lucide-react';

const footerLinks = {
  Company: [
    { label: 'Home', href: '/' },
    { label: 'Our Work', href: '/work' },
    { label: 'Services', href: '/#services' },
    { label: 'Get Started', href: '/onboarding' },
  ],
  Clients: [
    { label: 'Client Login', href: '/login' },
    { label: 'Client Dashboard', href: '/dashboard' },
    { label: 'Pay Invoice', href: '/dashboard' },
    { label: 'Send Message', href: '/dashboard' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github, href: '#', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#2a2a2a]">
      {/* Red accent line */}
      <div className="w-full h-px" style={{ backgroundColor: '#ff5757' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-1 mb-4">
              <span className="text-2xl font-bold tracking-tight text-white font-heading">
                TARMIC
              </span>
              <span className="text-2xl font-bold font-heading" style={{ color: '#ff5757' }}>
                .
              </span>
            </Link>
            <p className="text-xs tracking-[0.2em] uppercase text-[#b4b4b4] mb-6">
              Digital Solutions
            </p>
            <p className="text-sm text-[#b4b4b4] leading-relaxed max-w-xs">
              Full-service web development on a subscription model. Your digital presence, handled
              — month after month.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-4 mt-8">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-[#b4b4b4] hover:text-white transition-colors duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white mb-5">
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-[#b4b4b4] hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[#2a2a2a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#b4b4b4]">
            © {new Date().getFullYear()} Tarmic Digital Solutions. All rights reserved.
          </p>
          <p className="text-xs text-[#b4b4b4]">
            Built with precision.{' '}
            <span style={{ color: '#ff5757' }}>Delivered on subscription.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
