import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { lang, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: t.nav.hero, href: '#hero' },
    { name: lang === 'es' ? 'Resumen Ejecutivo' : 'Executive Summary', href: '#summary' },
    { name: t.nav.stats, href: '#stats' },
    { name: lang === 'es' ? 'Voces de la Industria' : 'Industry Voices', href: '#interviews' },
    { name: t.nav.diagnosis, href: '#diagnosis' },
    { name: lang === 'es' ? 'Análisis Comparativo' : 'Comparative Analysis', href: '#comparative' },
    { name: t.nav.proposal, href: '#proposal' },
  ];

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="md:hidden sticky top-0 bg-background border-b border-[#E5E5E5] z-50 flex items-center justify-between p-4 flex-shrink-0">
        <a href="#hero" className="font-serif font-bold text-xl tracking-tight text-text-primary">
          Reconfiguración<br/><span className="text-sm tracking-normal text-text-secondary">de la Política</span>
        </a>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
          className="text-text-primary p-2 focus:outline-none"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden sticky top-[73px] left-0 w-full bg-background z-40 border-b border-[#E5E5E5] flex flex-col px-6 py-4 overflow-hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-text-primary hover:text-accent border-b border-[#E5E5E5] py-3 transition-colors text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => { toggleLanguage(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 mt-6 text-text-primary font-medium hover:text-accent transition-colors"
            >
              <Globe className="w-5 h-5 text-accent" />
              <span>{lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}</span>
            </button>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar Sticky */}
      <aside className="hidden md:flex flex-col w-64 lg:w-72 h-screen sticky top-0 px-8 py-12 shrink-0 overflow-y-auto custom-scrollbar">
        <div className="mb-14">
          <a href="#hero" className="group">
            <h1 className="font-serif text-3xl font-bold leading-none text-text-primary group-hover:text-accent transition-colors">
              Recon-<br/>figuración
            </h1>
            <p className="mt-2 text-sm text-text-secondary font-medium tracking-wide uppercase border-t border-[#E5E5E5] pt-2">
              Política de Software
            </p>
          </a>
        </div>
        
        <nav className="flex flex-col gap-6 flex-1 border-t border-[#E5E5E5] pt-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-xs uppercase tracking-widest font-bold text-text-secondary hover:text-accent transition-colors relative group w-fit"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <div className="pt-8 mt-8 border-t border-[#E5E5E5]">
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-text-secondary hover:text-accent transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span>{lang === 'es' ? 'English' : 'Español'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
