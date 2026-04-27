import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative pt-24 pb-20 px-6 md:px-12 border-b border-[#E5E5E5] bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-8 pb-4 border-b-[3px] border-text-primary w-full">
          <span className="font-sans font-bold text-xs md:text-sm uppercase tracking-widest text-text-primary">
             {t.hero.cta.includes("Resumen") ? "Tesis de Posgrado" : "Postgraduate Thesis"}
          </span>
          <span className="w-[3px] h-[3px] rounded-none bg-accent"></span>
          <span className="font-sans font-bold text-xs md:text-sm uppercase tracking-widest text-text-secondary truncate">
            Universidad de San Andrés
          </span>
        </div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif font-bold text-text-primary leading-[1.05] tracking-tight mb-10"
        >
          {t.hero.titleMain} <span className="text-text-secondary font-normal italic">{t.hero.titleHighlight}</span>
        </motion.h1>
        
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-8 flex flex-col gap-8"
          >
            <p className="text-2xl md:text-3xl text-text-primary font-serif leading-snug border-l-[3px] border-accent pl-6">
              {t.hero.subtitle}
            </p>

            {/* Added Video Block to Hero Section */}
            <div className="w-full border border-[#1A1A1A] p-2 bg-background mt-4">
              <div className="aspect-video w-full bg-slate-900 overflow-hidden relative group">
                 <video 
                   autoPlay 
                   loop 
                   muted 
                   playsInline
                   className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                 >
                   <source src="/her section video.mp4" type="video/mp4" />
                 </video>
                 <div className="absolute inset-0 bg-slate-900/10 pointer-events-none" />
              </div>
              <p className="mt-4 font-sans text-xs text-text-secondary italic px-2 pb-2">
                Fragmento visual: Contexto y Reconfiguración de la Política Pública.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="md:col-span-4 border-t md:border-t-0 md:border-l border-[#E5E5E5] pt-8 md:pt-0 md:pl-8 flex flex-col items-start"
          >
             <p className="font-sans font-bold text-xs uppercase text-text-secondary tracking-widest border-b border-[#E5E5E5] pb-2 mb-6 w-full">Investigador</p>
             
             {/* Large, borderless author portrait matching editorial style, slightly reduced width */}
             <div className="w-[80%] aspect-square mb-6 relative overflow-hidden bg-transparent">
               <img 
                 src="/hero_section_image.png" 
                 alt="Facundo Silva" 
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
               />
             </div>

             <h3 className="font-serif text-2xl font-bold text-text-primary mb-2">Facundo Silva</h3>
             <p className="text-sm text-text-secondary mb-8 leading-relaxed font-sans">
               Maestría en Administración y Políticas Públicas.
             </p>
             <a href="#summary" className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-surface bg-accent px-6 py-3 hover:bg-text-primary transition-colors w-full border border-accent text-center">
                {t.hero.cta}
             </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
