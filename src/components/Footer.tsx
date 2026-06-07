import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-16 bg-surface-container-low border-t border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-4 md:px-16 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex flex-col items-center md:items-start gap-4">
          <span className="text-2xl font-black tracking-tighter text-primary">K-GRILL MODERN</span>
          <p className="text-on-surface-variant text-sm max-w-xs text-center md:text-left">
            Elevated Korean BBQ experience in the heart of Seoul.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
          <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
          <a href="#" className="hover:text-primary transition-colors">Instagram</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest opacity-60">
          © {currentYear} K-GRILL MODERN. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
