import { motion } from 'motion/react';
import { MapPin, Clock, Store } from 'lucide-react';

export default function InfoSection() {
  return (
    <section className="py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:auto-rows-[250px]">
          {/* Info Block */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="col-span-1 md:col-span-5 bg-surface-container-low p-10 rounded-2xl border border-outline-variant/30 flex flex-col justify-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
              <Store size={140} />
            </div>
            
            <h2 className="text-3xl font-bold text-on-surface mb-8 relative z-10">Visit Us</h2>
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-bold text-sm tracking-widest uppercase text-on-surface mb-1">Gangnam District, Seoul</p>
                  <p className="text-on-surface-variant text-sm">123 Premium Meat Blvd, 1st Floor</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-bold text-sm tracking-widest uppercase text-on-surface mb-1">Daily Hours</p>
                  <p className="text-on-surface-variant text-sm">17:00 - 23:30 (Last Order 22:00)</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interior Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="col-span-1 md:col-span-7 rounded-2xl overflow-hidden relative group"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0j5OZFpDkAo2h66M-juyWH7p2dA69bi6nMnL8YDTTBEYgiCQGCw779Cn6DtTM3teiYBar91NkUuOjcZUakUR9A1ErvrZk7B91s14B6WBhxdJdhAOHyGnI19BRsFUU-Mco-oUuEN4j5nFG_VH5OnKw9lrc0cbr0dAJKMlDC7ScF4S7HScMErQsxph7AVfb3oiBQPHtJloGLM7XZl7FEIoMViC_7x36i-vcEmUP_jLRICtzCyvm32wCA0XbExw5gUG4Hlt49cjnEiQ" 
              alt="K-Grill Modern Ambiance" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent flex items-end p-8">
              <span className="text-2xl font-bold text-white">Modern Ambiance</span>
            </div>
          </motion.div>

          {/* Charcoal Image */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="col-span-1 md:col-span-4 rounded-2xl overflow-hidden relative shadow-lg"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpclbkxDLDISUU39lXfgFlh_hbOVlaS9IfqXjxebkej11iHboiZhkdqsSCclzz68i7KOTPGXSt5dGaXeI9uzPHQgPWcGdChTM1VDRIliiYyhBlRwrL_VOmhhzUy_AnrjJIIoOA_Y4hjQkvu5eLcTVkEe_GQkx0JPr9fTL4bQIc9qoAzgpd9z2oINZXqWDDdzIW3bd96Bzu-49BJlEJF-L6G9kagHT0zo9oyjSZSvJcIZkAkOqOKM6bPODeXo9imAonxcIVERQpoIs" 
              alt="Quality Charcoal Embers" 
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Concept Quote */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="col-span-1 md:col-span-8 bg-surface-container p-10 rounded-2xl border border-outline-variant/30 flex items-center"
          >
            <p className="text-xl md:text-2xl text-on-surface-variant italic leading-relaxed font-medium">
              "We believe that true flavor begins with fire. Our charcoal is carefully selected to burn clean and hot, searing the finest cuts of meat to perfection while imparting a subtle, unmistakable smokiness."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
