import { motion } from 'motion/react';
import type { MenuItem } from '../types';

const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Hanwoo Galbi',
    price: '₩45k',
    description: 'Premium marbled short ribs, deeply scored and marinated in our secret house blend for a tender, caramelized finish.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRs3gG5C6LHo90cEgiLn65U1Z9k2S6RqvH7Gtj01jaRbntluMfvcLsFHSitgoGoIHVw0qz5ylWeWaxCmq0LVM1ioaZZvGhnuefh-owvyyyQvYAG9Cac1HH3nhdk89wZ0BYlzRNLJAwdNxjHmt5s_TBsdMjBfpD0LJd88QlU1tX9iTz9EVkW3HooqrIQxbLrYwnCqjiT1lYupm6ocr0nNGZzmm9T7dDp1_ZV51gdNv3-B5xarvj_IEAMpBhDFFVDoEVEWhK2hQKNKE',
    badge: 'Signature',
    badgeType: 'primary'
  },
  {
    id: '2',
    name: 'Special Roast',
    price: '₩38k',
    description: 'Thinly sliced, highly marbled cuts designed for a quick sear over white-hot embers to lock in intense savory juices.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbVWvOFCo57_D6mUvhS-4GIaNzgNfjHT2hOXsE9s4uHAvRJG55A9XUtpNO7mTynvZSUCHWRx8G_s98-QipOTzUa7YqfAx4OevBtrZegipskuNaZLS06xTA88uSrwWmpbXshDVsSCZxn7lJX3fC08RYJ5hb4bHZKqUY9CLdKvLcfaQEig4wL13Du2r0LTv4ScbOpRCRV2zsmrYNy8RGINUTwbVHiJFPYrRjORDikbB0P3kMr-SdqBged9gWw6P7zLX_w0EN3LzcoTo'
  },
  {
    id: '3',
    name: 'Thick Skirt Steak',
    price: '₩32k',
    description: 'A robust, beefy cut with incredible texture. Best enjoyed with a simple dip of roasted salt and sesame oil.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcMyty_ZVD39HWRwZyyx2vVXEomKb2KL9d7G2hnVuqPTRHnrNkTgRwETkIA7Em2oT8806bAWaRhQl9TH9JP9fTxFN862gCufTUt2OV14fhXo64Dg2GhqWZqiQJXyvyj3VfZGghd0noJiwbnK1Qi3X0ejuIZzeA3IUHun-5egLUvGm5PA6EO-MHvjip-81o-QPcI3ydNI3i-JQPAehjkgR1dR79PxcyMU3qc2Bp1hEd3Mp8-mEJ3KmZBk9LHm5Rl8AjFyPwdQGUqWw',
    badge: "Chef's Choice",
    badgeType: 'secondary'
  }
];

export default function MenuSection() {
  return (
    <section className="py-24 px-4 md:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-primary uppercase tracking-[0.3em] text-xs font-black mb-3 block"
        >
          Signature Cuts
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-on-surface"
        >
          Featured Menu
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MENU_ITEMS.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group flex flex-col h-full bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {item.badge && (
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  item.badgeType === 'primary' 
                    ? 'bg-primary-container text-on-primary-container' 
                    : 'bg-secondary/20 backdrop-blur-sm text-secondary border border-secondary/30'
                }`}>
                  {item.badge}
                </div>
              )}
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-on-surface">{item.name}</h3>
                <span className="text-primary-container font-bold text-lg">{item.price}</span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <motion.button 
          whileHover={{ y: -2 }}
          className="text-xs font-bold uppercase tracking-widest text-secondary border border-outline-variant px-8 py-3 rounded hover:bg-surface-container transition-all"
        >
          View Full Menu
        </motion.button>
      </div>
    </section>
  );
}
