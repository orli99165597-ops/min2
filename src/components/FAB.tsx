import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

export default function FAB() {
  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      className="fixed bottom-8 right-8 z-50"
    >
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Make a Reservation"
        className="bg-primary-container text-on-primary-container rounded-full w-16 h-16 flex items-center justify-center ambient-shadow hover:bg-primary transition-colors group relative"
      >
        <Calendar size={28} />
        <span className="absolute right-full mr-4 bg-surface-container-highest text-on-surface text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm">
          Reserve a Table
        </span>
      </motion.button>
    </motion.div>
  );
}
