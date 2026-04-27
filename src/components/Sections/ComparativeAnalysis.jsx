import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';

export default function ComparativeAnalysis() {
  const { t, lang } = useLanguage();

  const data = [
    {
      feature: lang === 'es' ? "Vigencia" : "Validity",
      lps: "2004 - 2019",
      lec: lang === 'es' ? "2020 - Actualidad" : "2020 - Present"
    },
    {
      feature: lang === 'es' ? "Sujetos" : "Subjects",
      lps: lang === 'es' ? "Solo Software y servicios informáticos" : "Only Software and IT services",
      lec: lang === 'es' ? "Software, Biotecnología, Aeroespacial, Audiovisual, e Industria 4.0" : "Software, Biotech, Aerospace, Audiovisual, Industry 4.0"
    },
    {
      feature: lang === 'es' ? "Requisitos (2 de 3)" : "Requirements (2 of 3)",
      lps: lang === 'es' ? "Exportaciones, Calidad, e I+D" : "Exports, Quality, and R&D",
      lec: lang === 'es' ? "Exportaciones, Calidad (mejoras), I+D o Capacitación" : "Exports, Quality (improvements), R&D or Training"
    },
    {
      feature: lang === 'es' ? "Beneficios Fiscales" : "Tax Benefits",
      lps: lang === 'es' ? "Bono fiscal (70% contrib.) y 60% reducción Ganancias" : "Tax bond (70% contrib.) and 60% Income Tax reduction",
      lec: lang === 'es' ? "Similares, pero segmentados por tamaño en Ganancias" : "Similar, but segmented by size in Income Tax"
    },
    {
      feature: lang === 'es' ? "Fondo de Fomento" : "Promotion Fund",
      lps: lang === 'es' ? "FONSOFT (específico para software)" : "FONSOFT (specific to software)",
      lec: lang === 'es' ? "FONPEC (toda la economía del conocimiento)" : "FONPEC (all knowledge economy)"
    }
  ];

  return (
    <section id="comparative" className="py-20 px-6 md:px-12 relative border-b border-[#E5E5E5] bg-surface">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary border-b border-[#E5E5E5] pb-4 mb-10 w-full flex items-center justify-between">
          <span>{t.comparative.title}</span>
          <span className="text-text-primary">V.</span>
        </h2>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-x-auto border-t-[3px] border-b border-[#1A1A1A] mt-6"
        >
          <table className="w-full text-left border-collapse my-0">
            <thead>
              <tr className="border-b border-text-primary">
                <th className="p-4 font-sans font-bold text-xs uppercase text-text-secondary tracking-widest w-1/3 align-bottom">Característica</th>
                <th className="p-4 font-sans font-bold text-sm text-text-primary w-1/3 align-bottom border-l border-[#E5E5E5]">{t.comparative.lps} (LPS)</th>
                <th className="p-4 font-sans font-bold text-sm text-text-primary w-1/3 align-bottom border-l border-[#E5E5E5]">{t.comparative.lec} (LEC)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr 
                  key={idx} 
                  className="border-b border-[#E5E5E5] last:border-0 hover:bg-slate-50 transition-colors"
                >
                  <td className="p-4 font-sans font-bold text-text-primary text-sm">{row.feature}</td>
                  <td className="p-4 font-sans text-text-secondary text-sm border-l border-[#E5E5E5]">{row.lps}</td>
                  <td className="p-4 font-sans text-text-secondary text-sm border-l border-[#E5E5E5]">{row.lec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
