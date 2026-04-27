import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export default function Summary() {
  const { t } = useLanguage();

  return (
    <section id="summary" className="py-20 px-6 md:px-12 border-b border-[#E5E5E5] bg-surface relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary border-b border-[#E5E5E5] pb-4 mb-10 w-full flex items-center justify-between">
          <span>{t.hero.cta.includes("Resumen") ? "Resumen Ejecutivo" : "Executive Summary"}</span>
          <span className="text-text-primary">I.</span>
        </h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="drop-cap text-lg md:text-xl text-text-primary leading-[1.8] font-sans">
            {t.summary.text}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
