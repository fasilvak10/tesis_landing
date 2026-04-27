import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-white/50 pt-16 pb-8 mt-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div className="max-w-md">
            <h3 className="text-xl font-serif font-semibold mb-4 text-slate-900">
              {t.proposal.title}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {t.footer.summary}
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <a 
              href="mailto:contact@example.com" 
              className="flex items-center gap-3 text-slate-600 hover:text-primary transition-colors"
            >
              <div className="p-2 rounded-full bg-slate-50 border border-slate-200">
                <Mail className="w-4 h-4" />
              </div>
              <span>contact@example.com</span>
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-3 text-slate-600 hover:text-primary transition-colors"
            >
              <div className="p-2 rounded-full bg-slate-50 border border-slate-200">
                <Linkedin className="w-4 h-4" />
              </div>
              <span className="flex items-center gap-1">
                {t.author.linkedin} <ArrowUpRight className="w-3 h-3" />
              </span>
            </a>
          </div>
        </div>
        
        <div className="border-t border-slate-200 pt-8 flex justify-between items-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Tesis de Maestría/Doctorado</p>
          <div className="flex items-center gap-2">
            <span>Built with React & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
