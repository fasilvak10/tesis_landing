import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';

export default function Author() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-6 md:px-12 relative border-b border-[#E5E5E5] bg-surface">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-12">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-64 shrink-0 relative group"
        >
          <div className="w-full aspect-square bg-transparent flex items-center justify-center -z-10 relative overflow-hidden">
            <img src="/hero_section_image.jpg" alt="Facundo Silva" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 text-left"
        >
          <h2 className="text-2xl md:text-4xl font-serif font-bold mb-4 text-text-primary">Facundo Silva</h2>
          <p className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary mb-6 border-b border-[#E5E5E5] pb-4">
             Autor / Investigador
          </p>
          <p className="text-lg md:text-xl text-text-primary mb-8 leading-relaxed font-sans">
            {t.author.bio}
          </p>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex flex-row items-center gap-2 font-sans font-bold text-xs uppercase tracking-widest text-surface bg-text-primary px-6 py-3 hover:bg-accent transition-colors border border-text-primary hover:border-accent"
          >
            {t.author.linkedin}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
