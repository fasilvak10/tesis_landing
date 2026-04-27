import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';
import { Quote as QuoteIcon } from 'lucide-react';

export default function Quote() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-6 md:px-12 relative border-b border-[#E5E5E5] bg-surface mt-0">
      <div className="max-w-4xl mx-auto flex justify-center">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <blockquote className="text-2xl md:text-4xl font-serif font-medium leading-snug md:leading-tight text-text-primary py-8 border-y-[3px] border-[#1A1A1A] my-8 text-center italic">
            "{t.quote.text}"
          </blockquote>
          
          <div className="flex justify-center items-center gap-4">
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary">
              — {t.quote.author}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
