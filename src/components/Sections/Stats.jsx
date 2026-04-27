import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function AnimatedCounter({ end, prefix = "", suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easeProgress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, end, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-serif font-bold text-text-primary">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function Stats() {
  const { t } = useLanguage();

  const statsList = [
    { num: 156, suffix: "k", label: t.stats.jobs },
    { num: 2.6, prefix: "$", suffix: "B", label: t.stats.exports },
    { val: "78%", label: t.stats.salary }
  ];

  return (
    <section id="stats" className="py-20 px-6 md:px-12 border-b border-[#E5E5E5] bg-surface relative">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary border-b border-[#E5E5E5] pb-4 mb-10 w-full flex items-center justify-between">
          <span>{t.stats.title}</span>
          <span className="text-text-primary">II.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-[#E5E5E5]">
          {statsList.map((stat, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.15 }}
               className="p-8 border-b border-r border-[#E5E5E5] text-center bg-background"
             >
               <div className="mb-4">
                 {stat.num ? (
                   <AnimatedCounter end={stat.num} prefix={stat.prefix} suffix={stat.suffix} />
                 ) : (
                   <span className="text-4xl md:text-5xl font-serif font-bold text-text-primary">
                     {stat.val}
                   </span>
                 )}
               </div>
               <p className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary">{stat.label}</p>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
