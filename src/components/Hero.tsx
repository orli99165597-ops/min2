import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <header className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDT7DrdVlQ7N6LEDtMTy054WlU2v1tQHg1q0_CPIMpU42GhKTLv6aNpA-l1TPE93DeUCm-ked8Fb_P8UBw9NL9isXiQrMULDNcxxo2kBFIFAdi_raXaYBX4XQ-DIOE_id2X5LowW7JoMw4GAIBdhTQnivvtJDyIAsxAhDI8d68c0XSPhxxmXymolo6KmedSLhMISXoMurj5aSfyeID3Iy3lWxDXSCHgojg6AoKRXdCxe-jwPdFHYu01D7yx5vEbQBT1AJCvNAJYZq4" 
          alt="Premium Korean BBQ Charcoal Grill" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-on-surface leading-[1.1]">
            진짜 고기는<br />
            <span className="text-primary-container">연기로 말한다.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-on-surface/80 max-w-2xl font-medium">
            Experience the authentic heat and deep flavors of premium Korean charcoal grilling. 
            Modern ambiance meets traditional craftsmanship.
          </p>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 bg-primary-container text-on-primary-container font-bold uppercase tracking-widest px-10 py-4 rounded-full flex items-center gap-3 ambient-shadow transition-all group"
          >
            <span>Book Your Table</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-px h-12 bg-outline-variant/50"
      />
    </header>
  );
}
