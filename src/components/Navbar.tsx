import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { label: 'Home', href: '#', active: true },
  { label: 'Menu', href: '#' },
  { label: 'Concept', href: '#' },
  { label: 'Shop Info', href: '#' },
  { label: 'News', href: '#' },
  { label: 'FAQ', href: '#' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-surface/90 backdrop-blur-md shadow-sm border-b border-outline-variant/30 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-16 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/30">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_d4-kZlb0lHSSYzuuKzY-2eZ9u5H1WxBTQTcWqbGSXcukuEqNr-1eMEgfcZtAsIuEOp1diaSBoM3BQmfOlIbLF3U7crkoIhTNH4Loz5fbPrzCCZ98UYxjqi7cxyK_F9_3Y6kNs9eup5hx2ooB-0QlOuRMwisNbV4od6GreSWCwNWBT7JcsgH_nV2cbzxOhXY6oBdcX-MElJiL4zKTP9m7I16Z2-iuGcBjBAfzzUtWhdMUHJE_GKTHo4SjWtlL2Mvf78z97BhoGdY" 
              alt="K-GRILL MODERN Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-bold text-xl tracking-tighter text-primary">K-GRILL MODERN</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 uppercase text-xs font-bold tracking-widest text-on-surface">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label}
              href={link.href}
              className={`hover:text-primary transition-colors relative group ${link.active ? 'text-primary' : ''}`}
            >
              {link.label}
              {link.active && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary"
                />
              )}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-xs font-bold uppercase tracking-widest text-secondary border border-outline-variant px-6 py-2 rounded hover:bg-surface-container transition-all">
            Contact
          </button>
          <button className="text-xs font-bold uppercase tracking-widest bg-primary-container text-on-primary-container px-6 py-2 rounded hover:opacity-90 transition-all shadow-sm">
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-surface border-b border-outline-variant shadow-xl p-6 flex flex-col gap-6 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                className="text-lg font-bold uppercase tracking-widest text-on-surface hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-4 pt-4 border-t border-outline-variant">
              <button className="w-full font-bold uppercase tracking-widest text-secondary border border-outline-variant py-3 rounded">
                Contact
              </button>
              <button className="w-full font-bold uppercase tracking-widest bg-primary-container text-on-primary-container py-3 rounded shadow-sm">
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
