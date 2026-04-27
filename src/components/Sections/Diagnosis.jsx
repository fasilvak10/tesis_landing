import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';

export default function Diagnosis() {
  const { t } = useLanguage();

  return (
    <section id="diagnosis" className="py-20 px-6 md:px-12 relative border-b border-[#E5E5E5] bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary border-b border-[#E5E5E5] pb-4 mb-10 w-full flex items-center justify-between">
          <span>{t.diagnosis.title}</span>
          <span className="text-text-primary">III.</span>
        </h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-text-primary leading-tight">
            {t.diagnosis.title}
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-[#E5E5E5]">
          {t.diagnosis.cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative p-8 border-b border-r border-[#E5E5E5] bg-surface hover:bg-slate-50 transition-colors"
            >
              <h4 className="text-xl font-serif font-bold mb-4 text-text-primary">
                {card.title}
              </h4>
              
              <p className="text-text-secondary leading-relaxed font-sans mt-4 text-sm md:text-base">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
