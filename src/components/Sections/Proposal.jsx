import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';

export default function Proposal() {
  const { t } = useLanguage();

  const TimelineItem = ({ title, idx }) => (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="flex gap-6 mb-8 group"
    >
      <div className="flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-white border-2 border-primary group-hover:bg-primary transition-colors z-10" />
        <div className="w-[1px] h-full bg-slate-200 group-last:hidden" />
      </div>
      <div className="pb-8 group-last:pb-0">
        <h4 className="text-lg font-medium text-slate-800 group-hover:text-primary transition-colors">
          {title}
        </h4>
      </div>
    </motion.div>
  );

  return (
    <section id="proposal" className="py-20 px-6 md:px-12 relative border-b border-[#E5E5E5] bg-surface">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary border-b border-[#E5E5E5] pb-4 mb-10 w-full flex items-center justify-between">
          <span>{t.proposal.title}</span>
          <span className="text-text-primary">VI.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-6">
          {/* LEC Modifications */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 border border-[#1A1A1A] bg-background"
          >
            <h3 className="text-2xl font-serif font-bold mb-10 text-text-primary flex items-center gap-4 border-b border-[#E5E5E5] pb-4">
              <span className="font-sans text-sm tracking-widest text-text-secondary uppercase">01</span>
              {t.proposal.lec}
            </h3>
            
            <div className="mt-8">
              {t.proposal.lecItems.map((item, idx) => (
                <TimelineItem key={idx} title={item} idx={idx} />
              ))}
            </div>
          </motion.div>

          {/* Complementary Policies */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 md:p-10 border border-[#1A1A1A] bg-background"
          >
            <h3 className="text-2xl font-serif font-bold mb-10 text-text-primary flex items-center gap-4 border-b border-[#E5E5E5] pb-4">
              <span className="font-sans text-sm tracking-widest text-text-secondary uppercase">02</span>
              {t.proposal.complementary}
            </h3>
            
            <div className="mt-8">
              {t.proposal.cItems.map((item, idx) => (
                <TimelineItem key={idx} title={item} idx={idx} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
