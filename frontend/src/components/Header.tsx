import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Courses', href: '#courses' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="bg-card card-shadow sticky top-0 z-50 border-b border-border">
      <div className="max-w-site mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
              <span className="text-primary-foreground font-bold text-sm sm:text-base tracking-wide font-sans">NM</span>
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-foreground tracking-wide leading-tight font-serif">
                NETAJI MAHAVIDYALAYA
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                Bachelor of Business Administration (BBA)
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-muted-foreground hover:text-primary hover:bg-accent transition-colors duration-150"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('#admission')}
              className="ml-2 px-4 py-2 rounded-lg text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 transition-opacity duration-150"
            >
              Apply Now
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border pb-4 pt-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-4 py-3 text-sm font-semibold text-muted-foreground hover:text-primary hover:bg-accent rounded-lg transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="px-4 pt-2">
              <button
                onClick={() => handleNavClick('#admission')}
                className="w-full px-4 py-2.5 rounded-lg text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Apply Now
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
