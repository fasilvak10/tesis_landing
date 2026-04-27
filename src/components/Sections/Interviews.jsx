import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export default function Interviews() {
  const { t } = useLanguage();
  const [hoveredId, setHoveredId] = useState(null);
  const scrollContainerRef = useRef(null);

  const interviews = t.interviews?.list || [
    { id: 1, name: "Entrevistado 1", role: "Especialista en Software", image: "/placeholder_1.png", quote: "El estado de la industria requiere segmentación." },
    { id: 2, name: "Entrevistado 2", role: "Investigador", image: "/placeholder_2.png", quote: "La integración productiva es clave para la innovación." },
    { id: 3, name: "Entrevistado 3", role: "Funcionario", image: "/placeholder_3.png", quote: "La desburocratización es un desafío pendiente." },
    { id: 4, name: "Entrevistado 4", role: "Emprendedor", image: "/placeholder_4.png", quote: "Necesitamos políticas públicas más dinámicas." },
    { id: 5, name: "Entrevistado 5", role: "Especialista", image: "/placeholder_5.png", quote: "Políticas más dinámicas." },
    { id: 6, name: "Entrevistado 6", role: "Emprendedor", image: "/placeholder_6.png", quote: "Reglas claras." }
  ];

  // Responsive configuration: Snap scroll track on mobile, overlapping mountain on desktop 
  // Base constants to simplify classes
  const baseWidth = "w-[80vw] sm:w-[50vw] md:w-[26%]"; 
  const baseClasses = "snap-center shrink-0 mr-8 md:mr-0 md:-ml-[12%]";
  const baseHeight = "h-[100%] md:h-[160%]";
  
  const collageConfig = [
    { zIndex: 25, classes: `${baseWidth} ${baseHeight} snap-center shrink-0 mr-8 md:mr-0 md:-ml-0 order-1 md:order-1` }, // Pallotti 
    { zIndex: 15, classes: `${baseWidth} ${baseHeight} ${baseClasses} order-2 md:order-2` }, // Weschler 
    { zIndex: 5,  classes: `${baseWidth} ${baseHeight} ${baseClasses} order-3 md:order-3` }, // Apolito 
    { zIndex: 30, classes: `${baseWidth} ${baseHeight} ${baseClasses} order-4 md:order-6` }, // Baum (Pushed to end only on desktop)
    { zIndex: 20, classes: `${baseWidth} ${baseHeight} ${baseClasses} order-5 md:order-4` }, // Roberts  
    { zIndex: 15, classes: `${baseWidth} ${baseHeight} ${baseClasses} order-6 md:order-5 pr-8 md:pr-0` } // Fernando 
  ];

  // Helper detecta qué entrevista está en el centro del scroll en mobile
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    
    // Si estamos en desktop, no hacemos auto-selección por scroll
    if (window.innerWidth >= 768) return;

    const container = scrollContainerRef.current;
    const scrollPosition = container.scrollLeft;
    const containerWidth = container.offsetWidth;
    const centerPoint = scrollPosition + (containerWidth / 2);

    let closestId = null;
    let minDistance = Infinity;

    // Calculamos qué hijo está más cerca del centro del contenedor
    // Array.from porque childNodes no tiene reduce
    Array.from(container.children).forEach((child, index) => {
      const childCenter = child.offsetLeft + (child.offsetWidth / 2);
      const distance = Math.abs(childCenter - centerPoint);
      if (distance < minDistance) {
        minDistance = distance;
        // Asignar el ID correspondiente al índice del elemento visible
        // CollageConfig decide el orden, pero interviews está en su orden original
        // Debemos usar el orden del DOM
        const orderIndex = Number(window.getComputedStyle(child).order) - 1;
        
        // Buscar quién debía ir en ese orderIndex (0-5)
        closestId = interviews[Math.max(0, orderIndex)]?.id;
      }
    });

    if (closestId && closestId !== hoveredId) {
      setHoveredId(closestId);
    }
  };

  return (
    <section id="interviews" className="py-20 px-6 md:px-12 relative border-b border-[#E5E5E5] bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary border-b border-[#E5E5E5] pb-4 mb-4 w-full flex items-center justify-between">
          <span>{t.interviews?.title || "Voces del Sector"}</span>
          <span className="text-text-primary">IV.</span>
        </h2>

        {/* Swipe Helper Notice (Mobile Only) */}
        <p className="md:hidden text-center text-xs text-text-secondary mb-8 uppercase tracking-widest animate-pulse opacity-70">
           ← Deslizá para ver entrevistas →
        </p>

        {/* Collage Container */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="relative w-full max-w-6xl mx-auto h-[350px] md:h-[400px] flex justify-start md:justify-center items-end mb-12 border-b border-[#1A1A1A] overflow-x-auto md:overflow-visible snap-x snap-mandatory px-8 md:px-0 scroll-pl-8 md:scroll-pl-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {interviews.map((interview, idx) => {
            const config = collageConfig[idx % collageConfig.length];
            const isHovered = hoveredId === interview.id;
            
            // Start z-index stacking from left to right, but bring hovered to front
            const zIndex = isHovered ? 50 : config.zIndex;

            return (
              <motion.div
                key={interview.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                onMouseEnter={() => setHoveredId(interview.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setHoveredId(interview.id)} // Permite seleccionar con tap en mobile
                className={`relative cursor-pointer transition-all duration-500 ease-in-out ${config.classes}`}
                style={{ zIndex }}
              >
                  <img 
                  src={interview.image} 
                  alt={interview.name}
                  className={`h-full w-full object-contain transition-all duration-500 ease-out origin-bottom grayscale-0 md:grayscale ${isHovered ? 'md:grayscale-0 md:scale-[1.02]' : 'md:hover:grayscale-0'} drop-shadow-md`}
                  style={{ objectPosition: 'bottom', display: 'block' }}
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = `https://ui-avatars.com/api/?name=${interview.name.replace(' ', '+')}&size=400&background=random`;
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Quote Display Area */}
        <div className="max-w-4xl mx-auto min-h-[140px] flex flex-col items-center justify-center pt-8 border-t border-[#E5E5E5]">
          <AnimatePresence mode="wait">
            {hoveredId !== null ? (
              <motion.div
                key={hoveredId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="w-full flex flex-col md:flex-row items-center justify-center gap-6"
              >
                <div className="md:w-1/3 text-center md:text-right border-b md:border-b-0 md:border-r border-[#E5E5E5] pb-4 md:pb-0 md:pr-8">
                  <h3 className="font-serif font-bold text-2xl text-text-primary leading-tight mb-2">
                    {interviews.find(i => i.id === hoveredId)?.name}
                  </h3>
                  <p className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary">
                    {interviews.find(i => i.id === hoveredId)?.role}
                  </p>
                </div>
                <div className="md:w-2/3 md:pl-8 py-4">
                  <p className="text-xl md:text-2xl text-text-primary font-serif italic leading-relaxed">
                    "{interviews.find(i => i.id === hoveredId)?.quote}"
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-sans font-bold text-xs uppercase tracking-widest text-text-secondary flex items-center justify-center h-full w-full py-12"
              >
                — Interacciones para Citas —
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
